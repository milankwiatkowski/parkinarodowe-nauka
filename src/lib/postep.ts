import { useCallback, useSyncExternalStore } from 'react';

/** Postępy trzymamy w przeglądarce. Strona nie ma serwera i nic nigdzie nie wysyła. */
export interface Postep {
  /** Identyfikatory fiszek oznaczonych jako „Umiem”. */
  umiem: string[];
  /** Najlepszy wynik (w procentach) dla każdego quizu. */
  rekordy: Record<string, number>;
}

const KLUCZ = 'ostoja-postep-v1';
const PUSTY: Postep = { umiem: [], rekordy: {} };

function wczytaj(): Postep {
  try {
    const surowe = JSON.parse(localStorage.getItem(KLUCZ) ?? 'null');
    if (!surowe || !Array.isArray(surowe.umiem) || typeof surowe.rekordy !== 'object') return PUSTY;
    return { umiem: surowe.umiem, rekordy: surowe.rekordy ?? {} };
  } catch {
    return PUSTY;
  }
}

let stan = wczytaj();
const sluchacze = new Set<() => void>();

function zapisz(nowy: Postep) {
  stan = nowy;
  try {
    localStorage.setItem(KLUCZ, JSON.stringify(nowy));
  } catch {
    // Tryb prywatny lub brak miejsca: postęp działa do zamknięcia karty.
  }
  sluchacze.forEach((f) => f());
}

export function usePostep() {
  const postep = useSyncExternalStore(
    (f) => {
      sluchacze.add(f);
      return () => sluchacze.delete(f);
    },
    () => stan,
  );
  const oznacz = useCallback((id: string, umiem: boolean) => {
    const zbior = new Set(stan.umiem);
    if (umiem) zbior.add(id);
    else zbior.delete(id);
    zapisz({ ...stan, umiem: [...zbior] });
  }, []);
  const zapiszWynik = useCallback((quiz: string, procent: number) => {
    if (procent > (stan.rekordy[quiz] ?? -1)) zapisz({ ...stan, rekordy: { ...stan.rekordy, [quiz]: procent } });
  }, []);
  const wyczyscTalie = useCallback((idFiszek: string[]) => {
    zapisz({ ...stan, umiem: stan.umiem.filter((id) => !idFiszek.includes(id)) });
  }, []);
  return { postep, oznacz, zapiszWynik, wyczyscTalie };
}
