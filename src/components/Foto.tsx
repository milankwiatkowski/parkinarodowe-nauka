import { zdjecie } from '../data/zdjecia';

interface Props {
  id: string;
  sizes: string;
  /** Pusty tekst, gdy podpis zdradzałby odpowiedź albo powtarzał tekst obok. */
  alt?: string;
  pilne?: boolean;
  className?: string;
}

/** Pionowe zdjęcia przycinamy tak, żeby w kadrze została głowa zwierzęcia albo szczyt skały. */
const KADR: Record<string, string> = {
  'bieszczadzki-s': '50% 14%',
  'karkonoski-s': '50% 30%',
  'babiogorski-s': '50% 25%',
  'ojcowski-2': '50% 30%',
  'ojcowski-s': '50% 78%',
};

export function Foto({ id, sizes, alt, pilne, className }: Props) {
  const z = zdjecie(id);
  const adres = (w: number) => `/img/${z.id}-${w}.webp`;
  return (
    <img
      className={className}
      src={adres(z.szerokosci[z.szerokosci.length > 1 ? 1 : 0])}
      srcSet={z.szerokosci.map((w) => `${adres(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={z.w}
      height={z.h}
      alt={alt ?? z.podpis}
      loading={pilne ? 'eager' : 'lazy'}
      fetchPriority={pilne ? 'high' : 'auto'}
      decoding="async"
      style={{ backgroundColor: z.kolor, objectPosition: KADR[z.id] }}
    />
  );
}

export function Autor({ id }: { id: string }) {
  const z = zdjecie(id);
  return (
    <span className="autor">
      Fot. <a href={z.zrodlo} target="_blank" rel="noreferrer">{z.autor}</a>, <a href={z.licencjaUrl} target="_blank" rel="noreferrer">{z.licencja}</a>
    </span>
  );
}
