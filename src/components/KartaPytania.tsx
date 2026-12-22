import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { parkPoId } from '../data/parki';
import type { PytanieQuizu } from '../lib/quiz';
import { Autor, Foto } from './Foto';
import { Mapa } from './Mapa';

const LITERY = ['A', 'B', 'C', 'D'];

interface Props {
  pytanie: PytanieQuizu;
  wybrana: number | null;
  onOdpowiedz: (i: number) => void;
  /** Klawisze A–D i 1–4 działają tylko w pełnym quizie. */
  klawisze?: boolean;
  children?: React.ReactNode;
}

export function KartaPytania({ pytanie, wybrana, onOdpowiedz, klawisze, children }: Props) {
  const odpowiedziano = wybrana !== null;
  const dobrze = wybrana === pytanie.poprawna;
  const park = parkPoId(pytanie.park);
  const wynikRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!klawisze || odpowiedziano) return;
    const obsluz = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const i = 'abcd'.indexOf(e.key.toLowerCase());
      const j = '1234'.indexOf(e.key);
      const n = i >= 0 ? i : j;
      if (n >= 0 && e.key.length === 1) onOdpowiedz(n);
    };
    window.addEventListener('keydown', obsluz);
    return () => window.removeEventListener('keydown', obsluz);
  }, [klawisze, odpowiedziano, onOdpowiedz]);

  useEffect(() => {
    if (klawisze && odpowiedziano) wynikRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [klawisze, odpowiedziano]);

  return (
    <div className="pytanie" data-obraz={pytanie.zdjecie || pytanie.mapa ? '' : undefined}>
      {pytanie.zdjecie && (
        <figure className="pytanie-foto">
          <Foto id={pytanie.zdjecie} sizes="(min-width: 900px) 520px, 100vw" alt="Zdjęcie do pytania" pilne={klawisze} />
          {odpowiedziano && <figcaption><Autor id={pytanie.zdjecie} /></figcaption>}
        </figure>
      )}
      {pytanie.mapa && (
        <div className="pytanie-mapa">
          <Mapa aktywny={pytanie.mapa} tylkoAktywny opis="Mapa Polski z jednym zaznaczonym parkiem" />
        </div>
      )}
      <div className="pytanie-tresc">
        <h2>{pytanie.tresc}</h2>
        {pytanie.wskazowka && <p className="wskazowka">{pytanie.wskazowka}</p>}
        <ol className="odpowiedzi">
          {pytanie.odpowiedzi.map((o, i) => {
            const stan = !odpowiedziano ? undefined : i === pytanie.poprawna ? 'dobra' : i === wybrana ? 'zla' : 'reszta';
            return (
              <li key={o}>
                <button type="button" data-stan={stan} disabled={odpowiedziano} onClick={() => onOdpowiedz(i)}>
                  <span className="litera" aria-hidden="true">{LITERY[i]}</span>
                  <span>{o}</span>
                  {stan === 'dobra' && <span className="znak">Prawidłowa</span>}
                  {stan === 'zla' && <span className="znak">Twój wybór</span>}
                </button>
              </li>
            );
          })}
        </ol>
        <div aria-live="polite" ref={wynikRef}>
          {odpowiedziano && (
            <div className="wyjasnienie" data-dobrze={dobrze || undefined}>
              <p><strong>{dobrze ? 'Zgadza się.' : `Prawidłowa odpowiedź: ${pytanie.odpowiedzi[pytanie.poprawna]}.`}</strong> {pytanie.wyjasnienie}</p>
              {park && <Link to={`/parki/${park.id}`}>{park.nazwa}</Link>}
            </div>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
