import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { potasuj } from '../lib/losowanie';
import { TALIE } from '../lib/fiszki';
import { QUIZY, pula, pytaniaOParku, wylosujQuiz } from '../lib/quiz';
import { MAPA, naMape } from './mapa';
import { PARKI, PASY } from './parki';
import { PYTANIA } from './pytania';
import { SLOWNICZEK } from './slowniczek';
import { ZDJECIA, parkZdjecia, zdjecie } from './zdjecia';

const ids = new Set(PARKI.map((p) => p.id));
const unikalne = (lista: string[]) => new Set(lista).size === lista.length;

/** Powtarzalny generator losowy, żeby testy były stabilne. */
const ziarno = (s: number) => () => {
  s = (s * 1664525 + 1013904223) % 4294967296;
  return s / 4294967296;
};

describe('parki', () => {
  it('jest ich 23, z unikalnymi danymi', () => {
    expect(PARKI).toHaveLength(23);
    for (const k of ['id', 'nazwa', 'krotka', 'symbol', 'siedziba', 'www'] as const) {
      expect(unikalne(PARKI.map((p) => p[k])), k).toBe(true);
    }
  });

  it('suma powierzchni zgadza się z danymi krajowymi (317 386 ha bez wód Bałtyku w Słowińskim PN)', () => {
    const suma = PARKI.reduce((s, p) => s + p.powierzchniaHa, 0);
    const wodyBaltyku = 11171;
    expect(Math.abs(suma - wodyBaltyku - 317386)).toBeLessThan(50);
  });

  it('rekordy z pytań zgadzają się z danymi', () => {
    const wgHa = [...PARKI].sort((a, b) => b.powierzchniaHa - a.powierzchniaHa);
    const wgRoku = [...PARKI].sort((a, b) => a.rok - b.rok);
    expect(wgHa.slice(0, 2).map((p) => p.id)).toEqual(['biebrzanski', 'kampinoski']);
    expect(wgHa.slice(-2).map((p) => p.id)).toEqual(['pieninski', 'ojcowski']);
    expect(wgRoku.slice(0, 2).map((p) => p.id).sort()).toEqual(['bialowieski', 'pieninski']);
    expect(wgRoku.at(-1)!.id).toBe('ujscie-warty');
    expect(PARKI.filter((p) => p.wojewodztwa.length === 3).map((p) => p.id)).toEqual(['drawienski']);
    expect(PARKI.filter((p) => p.pas === 'pobrzeza').map((p) => p.id).sort()).toEqual(['slowinski', 'wolinski']);
    const siedzibyMalopolska = PARKI.filter((p) => p.wojewodztwa[0] === 'małopolskie');
    expect(siedzibyMalopolska).toHaveLength(5);
  });

  it('statusy międzynarodowe zgadzają się z listami UNESCO i Ramsar', () => {
    expect(PARKI.filter((p) => p.biosfera)).toHaveLength(10);
    expect(PARKI.filter((p) => p.ramsar)).toHaveLength(8);
    expect(PARKI.filter((p) => p.dziedzictwo)).toHaveLength(2);
  });

  it('każdy pas ma parki, a każdy punkt mieści się na mapie', () => {
    for (const pas of PASY) expect(PARKI.some((p) => p.pas === pas.id)).toBe(true);
    for (const p of PARKI) {
      const { x, y } = naMape(p.wsp.lat, p.wsp.lon);
      expect(x > 0 && x < MAPA.width && y > 0 && y < MAPA.height, p.id).toBe(true);
    }
  });
});

describe('zdjęcia', () => {
  it('każdy park ma trzy zdjęcia i symbol', () => {
    for (const p of PARKI) for (const n of ['1', '2', '3', 's']) expect(() => zdjecie(`${p.id}-${n}`)).not.toThrow();
    expect(ZDJECIA).toHaveLength(23 * 4);
    expect(unikalne(ZDJECIA.map((z) => z.zrodlo))).toBe(true);
  });

  it('każde ma pliki, autora, wolną licencję i źródło', () => {
    for (const z of ZDJECIA) {
      expect(ids.has(parkZdjecia(z.id)), z.id).toBe(true);
      expect(z.autor.length, z.id).toBeGreaterThan(1);
      expect(z.licencja, z.id).toMatch(/^(CC0|CC BY|CC BY-SA|FAL|Public domain)/);
      expect(z.licencjaUrl, z.id).toMatch(/^https?:/);
      expect(z.zrodlo, z.id).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      for (const w of z.szerokosci) expect(fs.existsSync(`public/img/${z.id}-${w}.webp`), `${z.id}-${w}`).toBe(true);
    }
  });

  it('wskazówka nie zdradza nazwy parku', () => {
    for (const z of ZDJECIA) {
      if (!z.wskazowka) continue;
      const park = PARKI.find((p) => p.id === parkZdjecia(z.id))!;
      expect(z.wskazowka.toLowerCase()).not.toContain(park.krotka.toLowerCase());
    }
  });
});

describe('pytania i pojęcia', () => {
  it('bank pytań jest spójny', () => {
    expect(unikalne(PYTANIA.map((p) => p.id))).toBe(true);
    expect(unikalne(PYTANIA.map((p) => p.tresc))).toBe(true);
    for (const p of PYTANIA) {
      expect(unikalne([p.poprawna, ...p.bledne]), p.id).toBe(true);
      if (p.park) expect(ids.has(p.park), p.id).toBe(true);
    }
  });

  it('słowniczek wskazuje istniejące parki', () => {
    expect(unikalne(SLOWNICZEK.map((s) => s.haslo))).toBe(true);
    for (const s of SLOWNICZEK) if (s.przyklad) expect(ids.has(s.przyklad), s.haslo).toBe(true);
  });
});

describe('quizy', () => {
  it.each(QUIZY.map((q) => q.id))('%s: zawsze 4 różne odpowiedzi i jedna poprawna', (id) => {
    for (let s = 1; s <= 40; s++) {
      for (const p of pula(id, ziarno(s))) {
        expect(p.odpowiedzi, p.id).toHaveLength(4);
        expect(unikalne(p.odpowiedzi), `${p.id}: ${p.odpowiedzi}`).toBe(true);
        expect(p.poprawna, p.id).toBeGreaterThanOrEqual(0);
      }
      const quiz = wylosujQuiz(id, 10, ziarno(s));
      expect(quiz).toHaveLength(10);
      expect(unikalne(quiz.map((p) => p.id))).toBe(true);
    }
  });

  it('wygenerowane odpowiedzi zgadzają się z danymi parków', () => {
    const wszystkie = [...pula('symbole', ziarno(7)), ...pula('miejsca', ziarno(7)), ...pula('zdjecia', ziarno(7))];
    for (const p of wszystkie) {
      const park = PARKI.find((x) => x.id === p.park)!;
      const dobra = p.odpowiedzi[p.poprawna];
      const zle = p.odpowiedzi.filter((_, i) => i !== p.poprawna);
      const typ = p.id.slice(0, 2);
      if (typ === 'm2') {
        expect(park.wojewodztwa).toEqual([dobra]);
        for (const z of zle) expect(park.wojewodztwa).not.toContain(z);
      } else if (typ === 'm3') expect(dobra).toBe(park.siedziba);
      else if (typ === 'm4') expect(PASY.find((x) => x.nazwa === dobra)!.id).toBe(park.pas);
      else if (typ === 's2') expect(dobra).toBe(park.symbol);
      else expect(dobra).toBe(park.nazwa);
    }
  });

  it('każdy park ma trzy pytania na swojej stronie', () => {
    for (const p of PARKI) {
      const pytania = pytaniaOParku(p.id, 3, ziarno(3));
      expect(pytania, p.id).toHaveLength(3);
      for (const q of pytania) expect(q.park).toBe(p.id);
    }
  });
});

describe('fiszki', () => {
  it('mają unikalne identyfikatory i obie strony', () => {
    const wszystkie = TALIE.flatMap((t) => t.fiszki);
    expect(unikalne(wszystkie.map((f) => f.id))).toBe(true);
    for (const t of TALIE) {
      expect(() => zdjecie(t.okladka)).not.toThrow();
      for (const f of t.fiszki) {
        expect(f.id.startsWith(`${t.id}-`)).toBe(true);
        expect(f.przod.tekst || f.przod.zdjecie || f.przod.mapa, f.id).toBeTruthy();
        expect(f.tyl.tekst || f.tyl.dopisek, f.id).toBeTruthy();
      }
    }
  });
});

it('tasowanie zachowuje elementy i nie zmienia oryginału', () => {
  const a = [1, 2, 3, 4, 5];
  expect(potasuj(a, ziarno(1)).sort()).toEqual(a);
  expect(a).toEqual([1, 2, 3, 4, 5]);
});
