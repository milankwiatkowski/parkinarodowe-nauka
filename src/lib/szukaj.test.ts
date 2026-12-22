import { expect, it } from 'vitest';
import { PARKI } from '../data/parki';
import { szukajParkow } from './szukaj';

const znajdz = (q: string) => szukajParkow(PARKI, q).map((p) => p.id);

it('znajduje parki mimo odmiany i braku polskich znaków', () => {
  expect(znajdz('Dunajec')).toContain('pieninski');
  expect(znajdz('wydmy')).toEqual(expect.arrayContaining(['slowinski', 'kampinoski']));
  expect(znajdz('zubr')).toEqual(znajdz('żubry'));
  expect(znajdz('żubr')).toContain('bialowieski');
  expect(znajdz('Morskie Oko')).toEqual(['tatrzanski']);
});

it('puste zapytanie pokazuje wszystko, a bezsensowne nic', () => {
  expect(znajdz('  ')).toHaveLength(23);
  expect(znajdz('qqq')).toHaveLength(0);
});
