import { MAPA, naMape } from '../data/mapa';
import { PARKI, pasPoId } from '../data/parki';

interface Props {
  aktywny?: string;
  /** Bez tej funkcji mapa jest tylko obrazkiem. */
  onWybor?: (id: string) => void;
  /** Pokazuje wyłącznie aktywny punkt. */
  tylkoAktywny?: boolean;
  opis: string;
}

const PUNKTY = PARKI.map((p) => ({ park: p, ...naMape(p.wsp.lat, p.wsp.lon), szlak: pasPoId(p.pas).szlak }));

export function Mapa({ aktywny, onWybor, tylkoAktywny, opis }: Props) {
  const punkty = tylkoAktywny ? PUNKTY.filter((p) => p.park.id === aktywny) : PUNKTY;
  return (
    <div className="mapa" role={onWybor ? 'group' : 'img'} aria-label={opis} style={{ aspectRatio: `${MAPA.width} / ${MAPA.height}` }}>
      <svg viewBox={`0 0 ${MAPA.width} ${MAPA.height}`} aria-hidden="true">
        <path d={MAPA.path} />
      </svg>
      {punkty.map(({ park, x, y, szlak }) => {
        const styl = { left: `${(x / MAPA.width) * 100}%`, top: `${(y / MAPA.height) * 100}%` };
        const wspolne = { className: 'punkt', 'data-szlak': szlak, 'data-aktywny': park.id === aktywny || undefined, style: styl };
        return onWybor ? (
          <button key={park.id} type="button" {...wspolne} aria-pressed={park.id === aktywny} onClick={() => onWybor(park.id)} onMouseEnter={() => onWybor(park.id)} onFocus={() => onWybor(park.id)}>
            <span className="ukryte">{park.nazwa}</span>
          </button>
        ) : (
          <span key={park.id} {...wspolne} />
        );
      })}
    </div>
  );
}
