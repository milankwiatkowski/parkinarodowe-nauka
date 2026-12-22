import { pasPoId } from '../data/parki';
import type { PasId } from '../data/typy';

/** Znak szlaku turystycznego: dwa białe paski i kolor pasa krajobrazu. */
export function ZnakPasa({ pas }: { pas: PasId }) {
  const p = pasPoId(pas);
  return (
    <span className="znak-pasa">
      <span className="blaza" data-szlak={p.szlak} aria-hidden="true" />
      {p.nazwa}
    </span>
  );
}
