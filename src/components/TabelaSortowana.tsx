import { useState, type ReactNode } from 'react';

export interface Kolumna<T> {
  nazwa: string;
  komorka: (wiersz: T) => ReactNode;
  /** Bez tej funkcji kolumny nie da się sortować. */
  sortuj?: (wiersz: T) => string | number;
  /** Pierwsze kliknięcie sortuje od największej wartości. */
  odNajwiekszej?: boolean;
  liczba?: boolean;
}

interface Props<T> {
  wiersze: readonly T[];
  /** Pierwsza kolumna jest nagłówkiem wiersza i od niej zaczyna się sortowanie. */
  kolumny: Kolumna<T>[];
  opis: string;
}

export function TabelaSortowana<T extends { id: string }>({ wiersze, kolumny, opis }: Props<T>) {
  const [sort, setSort] = useState({ nr: 0, rosnaco: true });
  const wartosc = kolumny[sort.nr].sortuj!;
  const posortowane = [...wiersze].sort((a, b) => {
    const x = wartosc(a);
    const y = wartosc(b);
    const wynik = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'pl');
    return sort.rosnaco ? wynik : -wynik;
  });

  return (
    <div className="tabela-w" tabIndex={0} role="region" aria-label={opis}>
      <table>
        <thead>
          <tr>
            {kolumny.map((k, nr) => {
              const aktywna = sort.nr === nr;
              if (!k.sortuj) return <th key={k.nazwa} scope="col">{k.nazwa}</th>;
              return (
                <th key={k.nazwa} scope="col" aria-sort={aktywna ? (sort.rosnaco ? 'ascending' : 'descending') : undefined}>
                  <button type="button" onClick={() => setSort({ nr, rosnaco: aktywna ? !sort.rosnaco : !k.odNajwiekszej })}>
                    {k.nazwa}
                    <span aria-hidden="true">{aktywna ? (sort.rosnaco ? '↑' : '↓') : ''}</span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {posortowane.map((w) => (
            <tr key={w.id}>
              {kolumny.map((k, nr) =>
                nr === 0
                  ? <th key={k.nazwa} scope="row">{k.komorka(w)}</th>
                  : <td key={k.nazwa} className={k.liczba ? 'liczba' : undefined}>{k.komorka(w)}</td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
