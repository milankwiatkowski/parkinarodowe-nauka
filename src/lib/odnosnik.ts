import { krajobrazowyPoId } from '../data/krajobrazowe';
import { parkPoId } from '../data/parki';

/** Nazwa parku i adres jego opisu, tak samo dla parków narodowych i krajobrazowych. */
export function odnosnikParku(id: string | undefined): { nazwa: string; adres: string } | undefined {
  const krajobrazowy = krajobrazowyPoId(id);
  if (krajobrazowy) return { nazwa: krajobrazowy.nazwa, adres: `/krajobrazowe/${krajobrazowy.id}` };
  const narodowy = parkPoId(id);
  return narodowy && { nazwa: narodowy.nazwa, adres: `/parki/${narodowy.id}` };
}
