import { Link } from 'react-router-dom';
import { KRAJOBRAZOWE, grupaPoId } from '../data/krajobrazowe';
import { MALOPOLSKA, MAPA, naMape, type Obrys } from '../data/mapa';
import { PARKI, pasPoId } from '../data/parki';

export interface PunktMapy {
  id: string;
  nazwa: string;
  szlak: string;
  x: number;
  y: number;
}

interface PropsMapy {
  obrys: Obrys;
  punkty: PunktMapy[];
  aktywny?: string;
  /** Bez wyboru i bez linków mapa jest tylko obrazkiem. */
  onWybor?: (id: string) => void;
  /** Zamienia punkty w linki do stron parków. */
  adres?: (id: string) => string;
  opis: string;
}

export function MapaPunktow({ obrys, punkty, aktywny, onWybor, adres, opis }: PropsMapy) {
  return (
    <div className="mapa" role={onWybor || adres ? 'group' : 'img'} aria-label={opis} style={{ aspectRatio: `${obrys.width} / ${obrys.height}` }}>
      <svg viewBox={`0 0 ${obrys.width} ${obrys.height}`} aria-hidden="true">
        <path d={obrys.path} />
      </svg>
      {punkty.map(({ id, nazwa, szlak, x, y }) => {
        const wspolne = {
          className: 'punkt',
          'data-szlak': szlak,
          'data-aktywny': id === aktywny || undefined,
          style: { left: `${(x / obrys.width) * 100}%`, top: `${(y / obrys.height) * 100}%` },
        };
        const zdarzenia = onWybor && { onMouseEnter: () => onWybor(id), onFocus: () => onWybor(id) };
        if (adres) return <Link key={id} to={adres(id)} title={nazwa} {...wspolne} {...zdarzenia}><span className="ukryte">{nazwa}</span></Link>;
        if (onWybor) {
          return (
            <button key={id} type="button" {...wspolne} {...zdarzenia} aria-pressed={id === aktywny} onClick={() => onWybor(id)}>
              <span className="ukryte">{nazwa}</span>
            </button>
          );
        }
        return <span key={id} {...wspolne} />;
      })}
    </div>
  );
}

const PUNKTY: PunktMapy[] = PARKI.map((p) => ({ id: p.id, nazwa: p.nazwa, szlak: pasPoId(p.pas).szlak, ...naMape(p.wsp.lat, p.wsp.lon) }));

export const PUNKTY_KRAJOBRAZOWE: PunktMapy[] = KRAJOBRAZOWE.map((p) => ({ id: p.id, nazwa: p.nazwa, szlak: grupaPoId(p.grupa).szlak, ...naMape(p.wsp.lat, p.wsp.lon, MALOPOLSKA) }));

interface Props {
  aktywny?: string;
  onWybor?: (id: string) => void;
  /** Pokazuje wyłącznie aktywny punkt. */
  tylkoAktywny?: boolean;
  opis: string;
}

/** Mapa Polski z parkami narodowymi. */
export function Mapa({ tylkoAktywny, ...props }: Props) {
  return <MapaPunktow obrys={MAPA} punkty={tylkoAktywny ? PUNKTY.filter((p) => p.id === props.aktywny) : PUNKTY} {...props} />;
}

/** Jeden zaznaczony park do odgadnięcia. Parki krajobrazowe (pk-) pokazujemy na mapie Małopolski. */
export function MapaZagadka({ park }: { park: string }) {
  const krajobrazowy = PUNKTY_KRAJOBRAZOWE.find((p) => `pk-${p.id}` === park);
  if (krajobrazowy) return <MapaPunktow obrys={MALOPOLSKA} punkty={[krajobrazowy]} aktywny={krajobrazowy.id} opis="Mapa Małopolski z jednym zaznaczonym parkiem" />;
  return <Mapa aktywny={park} tylkoAktywny opis="Mapa Polski z jednym zaznaczonym parkiem" />;
}
