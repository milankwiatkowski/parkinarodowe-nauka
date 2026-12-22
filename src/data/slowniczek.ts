export interface Pojecie {
  haslo: string;
  definicja: string;
  /** Park, w którym najłatwiej to zobaczyć. */
  przyklad?: string;
}

export const SLOWNICZEK: Pojecie[] = [
  { haslo: 'park narodowy', definicja: 'Najwyższa forma ochrony przyrody w Polsce. Obejmuje co najmniej 1000 ha, a chroni się w nim całą przyrodę i krajobraz.' },
  { haslo: 'otulina', definicja: 'Pas ochronny wokół parku. Osłania go przed szkodliwym wpływem z zewnątrz, ale sam nie jest parkiem.' },
  { haslo: 'ochrona ścisła', definicja: 'Człowiek całkowicie i trwale rezygnuje z ingerencji w przyrodę. Zwalone drzewo zostaje tam, gdzie upadło.', przyklad: 'bialowieski' },
  { haslo: 'ochrona czynna', definicja: 'Człowiek pomaga przyrodzie, na przykład kosi łąki, usuwa obce gatunki albo zatrzymuje wodę na bagnach.', przyklad: 'gorczanski' },
  { haslo: 'rezerwat biosfery', definicja: 'Obszar wyróżniony przez UNESCO w programie „Człowiek i Biosfera” (MAB), w którym łączy się ochronę przyrody z życiem mieszkańców.', przyklad: 'babiogorski' },
  { haslo: 'konwencja ramsarska', definicja: 'Międzynarodowa umowa z 1971 roku o ochronie obszarów wodno-błotnych, ważnych zwłaszcza dla ptaków.', przyklad: 'biebrzanski' },
  { haslo: 'endemit', definicja: 'Gatunek, który występuje tylko na jednym, ograniczonym obszarze świata.', przyklad: 'karkonoski' },
  { haslo: 'relikt', definicja: 'Gatunek, który przetrwał z dawnej epoki, na przykład z czasu zlodowaceń, choć w okolicy już wyginął.', przyklad: 'poleski' },
  { haslo: 'gołoborze', definicja: 'Rumowisko ostrokrawędzistych głazów na zboczu góry, prawie bez roślin.', przyklad: 'swietokrzyski' },
  { haslo: 'połonina', definicja: 'Górska łąka ponad górną granicą lasu w Karpatach Wschodnich.', przyklad: 'bieszczadzki' },
  { haslo: 'regiel', definicja: 'Leśne piętro w górach. W reglu dolnym rosną głównie buki i jodły, w górnym świerki.', przyklad: 'babiogorski' },
  { haslo: 'kosodrzewina', definicja: 'Niska, płożąca się sosna górska. Tworzy gęste zarośla powyżej górnej granicy lasu.', przyklad: 'tatrzanski' },
  { haslo: 'torfowisko niskie', definicja: 'Bagno zasilane wodą z rzek lub gruntu, żyzne i porośnięte głównie turzycami.', przyklad: 'biebrzanski' },
  { haslo: 'torfowisko wysokie', definicja: 'Bagno zasilane tylko wodą z opadów, kwaśne i ubogie. Budują je głównie mchy torfowce.', przyklad: 'karkonoski' },
  { haslo: 'jezioro lobeliowe', definicja: 'Jezioro o bardzo czystej, ubogiej w składniki odżywcze wodzie, w którym rosną rzadkie rośliny, takie jak lobelia jeziorna.', przyklad: 'bory-tucholskie' },
  { haslo: 'suchar', definicja: 'Miejscowa nazwa małego śródleśnego jeziorka o brunatnej, kwaśnej wodzie, otoczonego torfowcami.', przyklad: 'wigierski' },
  { haslo: 'klif', definicja: 'Stromy brzeg podcinany przez fale morskie.', przyklad: 'wolinski' },
  { haslo: 'mierzeja', definicja: 'Długi, wąski wał piasku usypany przez morze, który oddziela od niego zatokę lub jezioro.', przyklad: 'slowinski' },
  { haslo: 'wydma ruchoma', definicja: 'Wydma nieutrwalona przez rośliny. Wiatr stale ją przesuwa.', przyklad: 'slowinski' },
  { haslo: 'jezioro przybrzeżne', definicja: 'Płytkie jezioro, które powstało, gdy mierzeja odcięła zatokę od morza.', przyklad: 'slowinski' },
  { haslo: 'rzeka anastomozująca', definicja: 'Rzeka płynąca wieloma stałymi korytami, które rozdzielają się i znów łączą.', przyklad: 'narwianski' },
  { haslo: 'przełom rzeki', definicja: 'Wąski, stromy odcinek doliny, w którym rzeka przecina pasmo wzniesień.', przyklad: 'pieninski' },
  { haslo: 'ostaniec', definicja: 'Samotna skała, która ocalała, gdy otaczające ją słabsze skały zniszczyła woda i wiatr.', przyklad: 'ojcowski' },
  { haslo: 'kocioł polodowcowy', definicja: 'Półkoliste zagłębienie o stromych ścianach, wyżłobione w górach przez lodowiec. Inaczej kar lub cyrk.', przyklad: 'karkonoski' },
  { haslo: 'morena', definicja: 'Wał lub wzgórze z gliny, piasku i głazów pozostawionych przez lodowiec.', przyklad: 'wielkopolski' },
  { haslo: 'sandr', definicja: 'Rozległa piaszczysta równina usypana przez wody z topniejącego lądolodu.', przyklad: 'bory-tucholskie' },
  { haslo: 'pradolina', definicja: 'Szeroka dolina, którą płynęły wody topniejącego lądolodu wzdłuż jego krawędzi.', przyklad: 'ujscie-warty' },
  { haslo: 'reintrodukcja', definicja: 'Ponowne wprowadzenie gatunku tam, gdzie kiedyś żył, a potem wyginął.', przyklad: 'kampinoski' },
];
