import dane from './zdjecia.json';

export interface Zdjecie {
  id: string;
  podpis: string;
  /** Podpowiedź w quizie. Zdjęcia bez wskazówki nie trafiają do quizu. */
  wskazowka?: string;
  w: number;
  h: number;
  szerokosci: number[];
  kolor: string;
  autor: string;
  licencja: string;
  licencjaUrl: string;
  zrodlo: string;
}

export const ZDJECIA = dane as Zdjecie[];
const poId = new Map(ZDJECIA.map((z) => [z.id, z]));

export function zdjecie(id: string): Zdjecie {
  const z = poId.get(id);
  if (!z) throw new Error(`Brak zdjęcia: ${id}`);
  return z;
}

export const parkZdjecia = (id: string) => id.replace(/-(\d|s)$/, '');
export const symbolParku = (parkId: string) => zdjecie(`${parkId}-s`);
export const okladka = (parkId: string) => zdjecie(`${parkId}-1`);
export const galeria = (parkId: string) => ['1', '2', '3'].map((n) => zdjecie(`${parkId}-${n}`));
