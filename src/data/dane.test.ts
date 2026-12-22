import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { potasuj } from '../lib/losowanie';
import { TALIE } from '../lib/fiszki';
import { QUIZY, pula, pytaniaOParku, wylosujQuiz } from '../lib/quiz';
import { DZIALY, dzialZAdresu } from '../lib/dzialy';
import { odnosnikParku } from '../lib/odnosnik';
import { GRUPY, KRAJOBRAZOWE, MIEJSCA, WSKAZOWKI, krajobrazowyPoId, parkKrajobrazowyZAdresu } from './krajobrazowe';
import { MALOPOLSKA, MAPA, naMape } from './mapa';
import { PARKI, PASY } from './parki';
import { PYTANIA } from './pytania';
import { SLOWNICZEK } from './slowniczek';
import { ZDJECIA, parkZdjecia, zdjecie } from './zdjecia';

const ids = new Set(PARKI.map((p) => p.id));
/** Zdjęcia parków krajobrazowych mają przedrostek pk- i nie trafiają do fiszek ani quizów. */
const idsKrajobrazowych = new Set(KRAJOBRAZOWE.map((p) => `pk-${p.id}`));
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

describe('parki krajobrazowe Małopolski', () => {
  it('jest ich 11, z unikalnymi danymi i stroną zarządcy', () => {
    expect(KRAJOBRAZOWE).toHaveLength(11);
    for (const k of ['id', 'nazwa', 'krotka', 'www', 'powierzchniaHa'] as const) {
      expect(unikalne(KRAJOBRAZOWE.map((p) => String(p[k]))), k).toBe(true);
    }
    for (const p of KRAJOBRAZOWE) {
      expect(p.www, p.id).toMatch(/^https:\/\/zpkwm\.pl\/park\/[a-z-]+\/$/);
      expect(p.zobacz, p.id).toHaveLength(3);
      expect([p.opis.length, p.zwierzeta.length, p.rosliny.length, p.ciekawostki.length], p.id).toEqual([2, 5, 5, 3]);
      expect(unikalne([...p.zwierzeta, ...p.rosliny]), p.id).toBe(true);
      expect(p.rezerwaty.length === 0, p.id).toBe(Boolean(p.bezRezerwatow));
      expect(p.rezerwaty.map((r) => r.rok), p.id).toEqual(p.rezerwaty.map((r) => r.rok).sort((a, b) => a - b));
    }
    for (const g of GRUPY) expect(KRAJOBRAZOWE.some((p) => p.grupa === g.id)).toBe(true);
  });

  it('rekordy i lata zgadzają się z opisami', () => {
    const wgHa = [...KRAJOBRAZOWE].sort((a, b) => b.powierzchniaHa - a.powierzchniaHa);
    expect(wgHa[0].id).toBe('popradzki');
    expect(wgHa.at(-1)!.id).toBe('rudnianski');
    expect([...KRAJOBRAZOWE].sort((a, b) => b.rok - a.rok)[0].id).toBe('beskidu-malego');
    expect(KRAJOBRAZOWE.filter((p) => p.rok === 1981)).toHaveLength(6);
    expect(KRAJOBRAZOWE.filter((p) => p.takze).map((p) => p.id).sort()).toEqual(['beskidu-malego', 'orlich-gniazd', 'pasma-brzanki']);
  });

  it('każdy ma swoją podstronę, a jej adres nie koliduje z zakładkami', () => {
    for (const p of KRAJOBRAZOWE) {
      expect(odnosnikParku(`pk-${p.id}`)).toMatchObject({ adres: `/krajobrazowe/${p.id}` });
      expect(parkKrajobrazowyZAdresu(p.id)).toBe(p);
      expect(['fiszki', 'quizy', 'sciaga']).not.toContain(p.id);
    }
    expect(parkKrajobrazowyZAdresu('nie-ma')).toBeUndefined();
  });

  it('każdy punkt leży wewnątrz obrysu województwa', () => {
    const obrys = MALOPOLSKA.path.slice(1, -1).split('L').map((p) => p.split(',').map(Number));
    for (const p of KRAJOBRAZOWE) {
      const { x, y } = naMape(p.wsp.lat, p.wsp.lon, MALOPOLSKA);
      let wewnatrz = false;
      for (let i = 0, j = obrys.length - 1; i < obrys.length; j = i++) {
        const [xi, yi] = obrys[i];
        const [xj, yj] = obrys[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) wewnatrz = !wewnatrz;
      }
      expect(wewnatrz, p.id).toBe(true);
    }
  });

  it('każdy dział pyta tylko o swoje parki', () => {
    for (const z of ZDJECIA) if (z.id.startsWith('pk-')) expect(z.wskazowka, z.id).toBeUndefined();
    for (const { id: dzial } of DZIALY) {
      const fiszki = TALIE.filter((t) => t.dzial === dzial).flatMap((t) => t.fiszki);
      const pytania = QUIZY.filter((q) => q.dzial === dzial).flatMap((q) => pula(q.id, ziarno(5)));
      const uzyte = [...fiszki.flatMap((f) => [f.przod.zdjecie, f.przod.mapa, f.park]), ...pytania.flatMap((p) => [p.zdjecie, p.mapa, p.park])];
      const obce = uzyte.filter((id) => id && id.startsWith('pk-') !== (dzial === 'krajobrazowe'));
      expect(obce, dzial).toEqual([]);
      expect(fiszki.length, dzial).toBeGreaterThan(0);
    }
  });

  it('podpowiedzi do zdjęć nie zdradzają parku', () => {
    for (const [id, wskazowka] of Object.entries(WSKAZOWKI)) {
      expect(() => zdjecie(id)).not.toThrow();
      const park = krajobrazowyPoId(parkZdjecia(id))!;
      for (const slowo of park.krotka.split(/[ -]/)) expect(wskazowka.toLowerCase(), id).not.toContain(slowo.slice(0, 6).toLowerCase());
    }
  });

  it('w quizie o każdy park pytają mapa, zdjęcie i miejsca, a poprawna odpowiedź to jego nazwa', () => {
    const pytania = [...pula('malopolska-zdjecia', ziarno(11)), ...pula('malopolska-miejsca', ziarno(11))];
    for (const p of KRAJOBRAZOWE) {
      const jego = pytania.filter((q) => q.park === `pk-${p.id}`);
      expect(new Set(jego.map((q) => q.id.slice(0, 2))), p.id).toEqual(new Set(['kz', 'km', 'kc']));
      for (const q of jego) expect(q.odpowiedzi[q.poprawna], q.id).toBe(p.nazwa);
    }
    const nazwy = new Set(KRAJOBRAZOWE.map((p) => p.nazwa));
    for (const q of pytania) for (const o of q.odpowiedzi) expect(nazwy.has(o), q.id).toBe(true);
  });

  it('miejsca do odgadnięcia są niepowtarzalne', () => {
    expect(unikalne(MIEJSCA.map((m) => m.nazwa))).toBe(true);
  });

  it('rekordy i liczby w pytaniach zgadzają się z danymi', () => {
    const odp = (id: string) => PYTANIA.find((p) => p.id === id)!.poprawna;
    const wg = (f: (p: (typeof KRAJOBRAZOWE)[number]) => number) => [...KRAJOBRAZOWE].sort((a, b) => f(a) - f(b)).map((p) => p.krotka);
    expect(odp('kr01')).toBe(wg((p) => -p.powierzchniaHa)[0]);
    expect(odp('kr02')).toBe(wg((p) => p.powierzchniaHa)[0]);
    expect(odp('kr03')).toBe(wg((p) => -p.rok)[0]);
    expect(odp('kr04')).toBe(String(KRAJOBRAZOWE.length));
    for (const p of KRAJOBRAZOWE) expect(odp('kr15').includes(p.krotka), p.id).toBe(Boolean(p.takze));
  });
});

describe('zdjęcia', () => {
  it('każdy park narodowy ma trzy zdjęcia i symbol, a krajobrazowy trzy zdjęcia', () => {
    for (const p of PARKI) for (const n of ['1', '2', '3', 's']) expect(() => zdjecie(`${p.id}-${n}`)).not.toThrow();
    for (const p of KRAJOBRAZOWE) for (const n of ['1', '2', '3']) expect(() => zdjecie(`pk-${p.id}-${n}`)).not.toThrow();
    expect(ZDJECIA).toHaveLength(23 * 4 + 11 * 3);
    expect(unikalne(ZDJECIA.map((z) => z.zrodlo))).toBe(true);
  });

  it('każde ma pliki, autora, wolną licencję i źródło', () => {
    for (const z of ZDJECIA) {
      const park = parkZdjecia(z.id);
      expect(ids.has(park) || idsKrajobrazowych.has(park), z.id).toBe(true);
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
      if (p.park) expect(odnosnikParku(p.park), p.id).toBeDefined();
      expect(p.park?.startsWith('pk-') ?? false, p.id).toBe(p.kategoria === 'malopolska-fakty' && p.park !== undefined);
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

  it('na stronie parku krajobrazowego pytania są o ten park i nie mają jego nazwy w odpowiedzi', () => {
    for (const p of KRAJOBRAZOWE) {
      for (let s = 1; s <= 40; s++) {
        const pytania = pytaniaOParku(`pk-${p.id}`, 3, ziarno(s));
        expect(pytania, p.id).toHaveLength(3);
        expect(unikalne(pytania.map((q) => q.id)), p.id).toBe(true);
        for (const q of pytania) {
          expect(q.park).toBe(`pk-${p.id}`);
          expect(q.odpowiedzi, q.id).toHaveLength(4);
          expect(unikalne(q.odpowiedzi), q.id).toBe(true);
          expect(q.odpowiedzi[q.poprawna], q.id).not.toBe(p.krotka);
        }
      }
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
        expect(f.przod.tekst || f.przod.zdjecie || f.przod.mapa, f.id).toBeTruthy();
        expect(f.tyl.tekst || f.tyl.dopisek, f.id).toBeTruthy();
        if (f.park) expect(odnosnikParku(f.park), f.id).toBeDefined();
      }
    }
  });
});

it('tasowanie zachowuje elementy i nie zmienia oryginału', () => {
  const a = [1, 2, 3, 4, 5];
  expect(potasuj(a, ziarno(1)).sort()).toEqual(a);
  expect(a).toEqual([1, 2, 3, 4, 5]);
});

describe('działy', () => {
  it('adres wskazuje właściwy dział', () => {
    for (const d of DZIALY) for (const adres of [d.parki, d.fiszki, d.quizy, d.sciaga]) expect(dzialZAdresu(adres).id, adres).toBe(d.id);
    expect(dzialZAdresu('/krajobrazowe/quizy/zdjecia').id).toBe('krajobrazowe');
    expect(dzialZAdresu('/parki/tatrzanski').id).toBe('narodowe');
    expect(dzialZAdresu('/').id).toBe('narodowe');
  });

  it('adresy talii i quizów są niepowtarzalne, a wyniki zapisują się osobno', () => {
    expect(unikalne(TALIE.map((t) => `${t.dzial}/${t.id}`))).toBe(true);
    expect(unikalne(QUIZY.map((q) => `${q.dzial}/${q.adres}`))).toBe(true);
    expect(unikalne(QUIZY.map((q) => q.id))).toBe(true);
    for (const q of QUIZY) expect(() => zdjecie(q.okladka)).not.toThrow();
  });
});
