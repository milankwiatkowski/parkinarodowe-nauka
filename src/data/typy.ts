export type PasId = 'pobrzeza' | 'pojezierza' | 'niziny' | 'wyzyny' | 'gory';

export interface Pas {
  id: PasId;
  nazwa: string;
  /** Kolor szlaku turystycznego, którym oznaczamy pas na stronie. */
  szlak: string;
  opis: string;
}

export interface Park {
  id: string;
  nazwa: string;
  /** Krótka nazwa używana na mapie i w listach. */
  krotka: string;
  /** Nazwa w miejscowniku: „w Tatrzańskim Parku Narodowym”. */
  gdzie: string;
  pas: PasId;
  wojewodztwa: string[];
  siedziba: string;
  rok: number;
  rokUwaga?: string;
  powierzchniaHa: number;
  powierzchniaUwaga?: string;
  kraina: string;
  symbol: string;
  symbolLacina?: string;
  symbolOpis: string;
  wsp: { lat: number; lon: number };
  haslo: string;
  opis: string[];
  zwierzeta: string[];
  rosliny: string[];
  zobacz: { nazwa: string; opis: string }[];
  ciekawostki: string[];
  biosfera: boolean;
  ramsar: boolean;
  dziedzictwo: boolean;
  www: string;
}
