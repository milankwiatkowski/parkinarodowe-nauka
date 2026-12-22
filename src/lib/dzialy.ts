import { useLocation } from 'react-router-dom';

export type DzialId = 'narodowe' | 'krajobrazowe';

/** Serwis ma dwa działy o takim samym układzie: parki, fiszki, quizy i ściąga. */
export interface Dzial {
  id: DzialId;
  /** Druga część nazwy po słowie „Parki”, które na telefonie jest ukryte. */
  rodzaj: string;
  parki: string;
  fiszki: string;
  quizy: string;
  sciaga: string;
}

export const DZIALY: Dzial[] = [
  { id: 'narodowe', rodzaj: 'Narodowe', parki: '/parki', fiszki: '/fiszki', quizy: '/quizy', sciaga: '/sciaga' },
  { id: 'krajobrazowe', rodzaj: 'Krajobrazowe', parki: '/krajobrazowe', fiszki: '/krajobrazowe/fiszki', quizy: '/krajobrazowe/quizy', sciaga: '/krajobrazowe/sciaga' },
];

export function dzialZAdresu(pathname: string): Dzial {
  return DZIALY[/^\/krajobrazowe(\/|$)/.test(pathname) ? 1 : 0];
}

/** Dział bieżącej strony. Strona źródeł jest wspólna, więc pamięta dział, z którego się na nią weszło. */
export function useDzial(): Dzial {
  const { pathname, state } = useLocation();
  return DZIALY.find((d) => d.id === (state as { dzial?: DzialId } | null)?.dzial) ?? dzialZAdresu(pathname);
}
