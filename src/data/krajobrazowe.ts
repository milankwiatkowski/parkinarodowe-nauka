export type GrupaId = 'jura' | 'karpaty';

/** Oddziały zarządcy parków w miejscowniku. */
export const ODDZIALY = { Kraków: 'w Krakowie', Tarnów: 'w Tarnowie', Rytro: 'w Rytrze' };

export interface ParkKrajobrazowy {
  id: string;
  nazwa: string;
  krotka: string;
  grupa: GrupaId;
  rok: number;
  rokUwaga?: string;
  /** Tylko część leżąca w województwie małopolskim. */
  powierzchniaHa: number;
  /** Drugie województwo, jeśli park przekracza granicę Małopolski. */
  takze?: string;
  kraina: string;
  polozenie: string;
  /** Oddział Zespołu Parków Krajobrazowych, który opiekuje się parkiem. */
  oddzial: keyof typeof ODDZIALY;
  /** Przybliżony środek małopolskiej części, do pokazania na mapie. */
  wsp: { lat: number; lon: number };
  haslo: string;
  opis: string[];
  /** Skąd pochodzi nazwa parku. */
  nazwaOd: string;
  zobacz: { nazwa: string; opis: string }[];
  zwierzeta: string[];
  rosliny: string[];
  rezerwaty: { nazwa: string; rok: number; opis: string }[];
  /** Wyjaśnienie dla parków, w których nie ma rezerwatów. */
  bezRezerwatow?: string;
  ciekawostki: string[];
  www: string;
}

export const GRUPY: { id: GrupaId; nazwa: string; szlak: string; opis: string }[] = [
  { id: 'jura', nazwa: 'Jura i okolice Krakowa', szlak: 'żółty', opis: 'Wapienne skały, doliny potoków, jaskinie i zamki.' },
  { id: 'karpaty', nazwa: 'Karpaty: pogórza i Beskidy', szlak: 'czerwony', opis: 'Zalesione wzgórza i góry zbudowane z piaskowców i łupków.' },
];

const strona = (adres: string) => `https://zpkwm.pl/park/${adres}/`;

/** Dane i opisy: Zespół Parków Krajobrazowych Województwa Małopolskiego (grudzień 2026). */
export const KRAJOBRAZOWE: ParkKrajobrazowy[] = [
  {
    id: 'bielansko-tyniecki',
    nazwa: 'Bielańsko-Tyniecki Park Krajobrazowy',
    krotka: 'Bielańsko-Tyniecki',
    grupa: 'jura',
    rok: 1981,
    powierzchniaHa: 6359.09,
    kraina: 'Brama Krakowska, dolina Wisły',
    polozenie: 'Między Krakowem, Skawiną a Czernichowem',
    oddzial: 'Kraków',
    wsp: { lat: 50.035, lon: 19.8 },
    haslo: 'Wapienne wzgórza i klasztory nad Wisłą',
    opis: [
      'Zaczyna się w granicach Krakowa i ciągnie się za miasto, w stronę Czernichowa. Obejmuje dolinę Wisły i wapienne wzgórza, a jego największym lasem jest Las Wolski.',
      'Skały powstały na dnie jurajskiego morza. Później ruchy skorupy ziemskiej jedne bloki wyniosły, a inne obniżyły. Między wzgórzami płynie Wisła, która zostawiła tu zakola i starorzecza.',
    ],
    nazwaOd: 'Od Bielan i Tyńca, gdzie stoją klasztory kamedułów i benedyktynów.',
    zobacz: [
      { nazwa: 'Opactwo benedyktynów w Tyńcu', opis: 'Założone w XI wieku na skale nad Wisłą.' },
      { nazwa: 'Panieńskie Skały', opis: 'Wąwóz ze skałkami i starymi bukami w Lesie Wolskim.' },
      { nazwa: 'Skołczanka', opis: 'Rezerwat rzadkich owadów, głównie motyli.' },
    ],
    zwierzeta: ['podkowiec mały', 'dzięcioł średni', 'puszczyk uralski', 'modraszek telejus', 'gniewosz plamisty'],
    rosliny: ['dąb', 'buk', 'zawilec gajowy', 'lilia złotogłów', 'kosaciec syberyjski'],
    rezerwaty: [
      { nazwa: 'Panieńskie Skały', rok: 1953, opis: 'wąwóz ze skałami i stare buki' },
      { nazwa: 'Bielańskie Skałki', rok: 1957, opis: 'murawy na wapiennych skałach' },
      { nazwa: 'Skołczanka', rok: 1957, opis: 'rzadkie owady, głównie motyle' },
      { nazwa: 'Skałki Przegorzalskie', rok: 1959, opis: 'skalna ściana z ciepłolubnymi roślinami' },
    ],
    ciekawostki: [
      'Opactwo w Tyńcu założono w XI wieku, a klasztor kamedułów na Bielanach dopiero w XVII wieku.',
      'Kopiec Piłsudskiego na wzgórzu Sowiniec ma 35 metrów wysokości. Usypano go w latach 1934–1937.',
      'Jaskinia Twardowskiego to jedna z większych jaskiń Jury. Jej korytarze mają razem ponad 500 metrów.',
    ],
    www: strona('bielansko-tyniecki-park-krajobrazowy'),
  },
  {
    id: 'dlubnianski',
    nazwa: 'Dłubniański Park Krajobrazowy',
    krotka: 'Dłubniański',
    grupa: 'jura',
    rok: 1981,
    powierzchniaHa: 11158.42,
    kraina: 'Pogranicze Jury i Wyżyny Miechowskiej',
    polozenie: 'Dolina Dłubni od Trzyciąża po Raciborowice',
    oddzial: 'Kraków',
    wsp: { lat: 50.23, lon: 19.93 },
    haslo: 'Dolina źródeł i dawnych młynów',
    opis: [
      'Osią parku jest rzeka Dłubnia, którą zasila kilkadziesiąt źródeł. Dawniej napędzała młyny, tartaki i folusze, czyli warsztaty, w których spilśniano sukno.',
      'To kraina pól: lasy zajmują tylko 17% powierzchni. W dolinie przetrwały stare kościoły i szlacheckie dwory z parkami, a na ciepłych zboczach rosną rzadkie rośliny muraw.',
    ],
    nazwaOd: 'Od rzeki Dłubni, która jest osią parku.',
    zobacz: [
      { nazwa: 'Źródło Jordan w Ściborzycach', opis: 'Woda ma tu błękitno-turkusowy kolor.' },
      { nazwa: 'Kościół w Wysocicach', opis: 'Romańska świątynia z przełomu XII i XIII wieku.' },
      { nazwa: 'Klasztor norbertanek w Imbramowicach', opis: 'Ufundowany w 1223 roku.' },
    ],
    zwierzeta: ['bóbr europejski', 'pstrąg potokowy', 'płomykówka', 'ropucha zielona', 'paź żeglarz'],
    rosliny: ['sosna', 'dąb', 'zawilec wielkokwiatowy', 'len złocisty', 'dziewięćsił bezłodygowy'],
    rezerwaty: [],
    bezRezerwatow: 'W tym parku nie ma rezerwatów. Są za to pomniki przyrody: stare drzewa i źródła, na przykład Jordan w Ściborzycach.',
    ciekawostki: [
      'Dolinę Dłubni nazywano Doliną Młynów, bo młyn wodny stał tu prawie w każdej miejscowości.',
      'Kościół w Wysocicach to jeden z najlepszych przykładów architektury romańskiej w Polsce.',
      'Ze źródła Jordan wypływa od 19 do 106 litrów wody na sekundę.',
    ],
    www: strona('dlubnianski-park-krajobrazowy'),
  },
  {
    id: 'dolinki-krakowskie',
    nazwa: 'Park Krajobrazowy Dolinki Krakowskie',
    krotka: 'Dolinki Krakowskie',
    grupa: 'jura',
    rok: 1981,
    powierzchniaHa: 23476.65,
    kraina: 'Wyżyna Olkuska',
    polozenie: 'Między Krakowem, Trzebinią a Olkuszem',
    oddzial: 'Kraków',
    wsp: { lat: 50.17, lon: 19.73 },
    haslo: 'Skalne doliny i jaskinie pod Krakowem',
    opis: [
      'Potoki wcięły się w jurajskie wapienie i utworzyły głębokie doliny ze skalnymi ścianami i jaskiniami. Nad dolinami sterczą samotne skały o nazwach takich jak Pytajnik czy Żabi Koń.',
      'Jurajskie wapienie mają około 160 milionów lat. W Dębniku i Dolinie Racławki widać skały dużo starsze, sprzed 310–390 milionów lat.',
    ],
    nazwaOd: 'Od wielu dolinek, potocznie zwanych Dolinkami Podkrakowskimi.',
    zobacz: [
      { nazwa: 'Brama Bolechowicka', opis: 'Dwie białe skały, między którymi wchodzi się do doliny.' },
      { nazwa: 'Dolina Będkowska', opis: 'Ma 7–8 km długości, wodospad Szum i najwyższą skałę Jury, Sokolicę.' },
      { nazwa: 'Dolina Racławki', opis: 'Największy rezerwat krajobrazowy w Małopolsce.' },
    ],
    zwierzeta: ['podkowiec mały', 'nocek orzęsiony', 'popielica', 'zimorodek', 'ropucha zielona'],
    rosliny: ['buk', 'żywiec gruczołowaty', 'brzoza ojcowska', 'obuwik pospolity', 'dziewięćsił bezłodygowy'],
    rezerwaty: [
      { nazwa: 'Dolina Racławki', rok: 1962, opis: 'największy rezerwat krajobrazowy w Małopolsce' },
      { nazwa: 'Wąwóz Bolechowicki', rok: 1968, opis: 'Brama Bolechowicka i murawy na skałach' },
      { nazwa: 'Dolina Eliaszówki', rok: 1989, opis: 'stare buki i ruiny pustelni karmelitów' },
      { nazwa: 'Dolina Kluczwody', rok: 1989, opis: 'las grądowy i murawy na skałach' },
      { nazwa: 'Dolina Szklarki', rok: 1989, opis: 'lasy na skalistych stokach' },
    ],
    ciekawostki: [
      'Jaskinia Wierzchowska Górna ma około 1000 metrów długości. Z przewodnikiem można przejść 700 metrów.',
      'W Jaskini Nietoperzowej około 38 tysięcy lat temu obozowali łowcy niedźwiedzi jaskiniowych.',
      'Koło Jerzmanowic stoi ponad 100 wapiennych ostańców, czyli samotnych skał.',
    ],
    www: strona('park-krajobrazowy-dolinki-krakowskie'),
  },
  {
    id: 'rudnianski',
    nazwa: 'Rudniański Park Krajobrazowy',
    krotka: 'Rudniański',
    grupa: 'jura',
    rok: 1981,
    powierzchniaHa: 5813.9,
    kraina: 'Garb Tenczyński i dolina Wisły',
    polozenie: 'Między Alwernią a Czernichowem',
    oddzial: 'Kraków',
    wsp: { lat: 50.033, lon: 19.583 },
    haslo: 'Podmokła dolina i ptaki nad Wisłą',
    opis: [
      'To najmniejszy park krajobrazowy Małopolski. Na południu jego granicę wyznacza Wisła, a w podmokłej dolinie potoku Rudno rosną łęgi i chroniony skrzyp olbrzymi.',
      'W parku stwierdzono 182 gatunki ptaków. Wapienne wzgórza porastają ciepłolubne rośliny, a w starych kamieniołomach widać porfir i melafir, czyli skały po dawnych wulkanach.',
    ],
    nazwaOd: 'Od potoku Rudno. Wieś Rudno z zamkiem Tenczyn leży już w sąsiednim parku.',
    zobacz: [
      { nazwa: 'Kajasówka', opis: 'Wapienny grzbiet wyniesiony ponad okolicę wzdłuż uskoków.' },
      { nazwa: 'Dolina Potoku Rudno', opis: 'Rezerwat z lasem olszowym i starym kamieniołomem porfiru.' },
      { nazwa: 'Alwernia', opis: 'Barokowy klasztor bernardynów i Muzeum Pożarnictwa.' },
    ],
    zwierzeta: ['kumak górski', 'bóbr europejski', 'czapla siwa', 'żuraw', 'puszczyk uralski'],
    rosliny: ['skrzyp olbrzymi', 'pióropusznik strusi', 'kłokoczka południowa', 'wawrzynek wilczełyko', 'lilia złotogłów'],
    rezerwaty: [
      { nazwa: 'Kajasówka', rok: 1962, opis: 'wapienny grzbiet z jaskinią i murawami' },
      { nazwa: 'Dolina Potoku Rudno', rok: 2001, opis: 'podmokłe lasy i kamieniołom porfiru' },
    ],
    ciekawostki: [
      'Dolina potoku Rudno to jedyne na niżu stanowisko kumaka górskiego. Ten płaz ma źrenice w kształcie serca.',
      'Bobry wróciły tu w latach 80. XX wieku. Wypuszczono dwie pary oraz samicę z dwoma młodymi.',
      'Muzeum Pożarnictwa w Alwerni to najstarsze takie muzeum w Polsce.',
    ],
    www: strona('rudnianski-park-krajobrazowy'),
  },
  {
    id: 'tenczynski',
    nazwa: 'Tenczyński Park Krajobrazowy',
    krotka: 'Tenczyński',
    grupa: 'jura',
    rok: 1981,
    powierzchniaHa: 15154.25,
    kraina: 'Garb Tenczyński i Rów Krzeszowicki',
    polozenie: 'Między Krakowem a Chrzanowem',
    oddzial: 'Kraków',
    wsp: { lat: 50.1, lon: 19.52 },
    haslo: 'Zamki, wąwozy i ślady kopalń',
    opis: [
      'Na zachodzie parku rośnie Puszcza Dulowska. To pozostałość wielkiego lasu, który w średniowieczu sięgał od Krakowa po rzekę Przemszę.',
      'Podłoże jest tu wyjątkowo różnorodne: jurajskie wapienie, skały po dawnych wulkanach i pokłady węgla. Koło Tenczynka wydobywano węgiel już w XVIII wieku.',
    ],
    nazwaOd: 'Od Garbu Tenczyńskiego i Tenczynka, a te od rodu Tenczyńskich, właścicieli zamku.',
    zobacz: [
      { nazwa: 'Zamek Tenczyn w Rudnie', opis: 'Ruiny obronnej rezydencji z XIV wieku.' },
      { nazwa: 'Dolina Mnikowska', opis: 'Przełom rzeki Sanki wśród wapiennych skał.' },
      { nazwa: 'Zamek Lipowiec', opis: 'Zamek biskupów krakowskich z XIII wieku.' },
    ],
    zwierzeta: ['łoś', 'popielica', 'nocek orzęsiony', 'dzięcioł czarny', 'czerwończyk nieparek'],
    rosliny: ['grab', 'buk', 'rosiczka okrągłolistna', 'lilia złotogłów', 'bluszcz pospolity'],
    rezerwaty: [
      { nazwa: 'Lipowiec', rok: 1959, opis: 'stary las bukowy wokół zamku' },
      { nazwa: 'Skała Kmity', rok: 1959, opis: 'skały w przełomie Rudawy' },
      { nazwa: 'Dolina Mnikowska', rok: 1963, opis: 'skały w przełomie Sanki' },
      { nazwa: 'Bukowica', rok: 1987, opis: 'buczyna na wapiennym wzgórzu' },
      { nazwa: 'Zimny Dół', rok: 1991, opis: 'wapienne skały i kwitnący bluszcz' },
    ],
    ciekawostki: [
      'Na skale w Dolinie Mnikowskiej jest obraz Matki Boskiej. Pierwszą wersję namalował w 1863 roku Walery Eljasz-Radzikowski.',
      'W piaskowcach koło Kwaczały trafiają się skamieniałe pnie drzew.',
      'W skansenie w Wygiełzowie stoją drewniane budynki przeniesione z terenów między Krakowem a Chrzanowem.',
    ],
    www: strona('tenczynski-park-krajobrazowy'),
  },
  {
    id: 'orlich-gniazd',
    nazwa: 'Park Krajobrazowy Orlich Gniazd',
    krotka: 'Orlich Gniazd',
    grupa: 'jura',
    rok: 1981,
    rokUwaga: 'Śląska część powstała rok wcześniej.',
    powierzchniaHa: 15782.08,
    takze: 'śląskie',
    kraina: 'Wyżyna Krakowsko-Częstochowska',
    polozenie: 'Na północ od Olkusza',
    oddzial: 'Kraków',
    wsp: { lat: 50.32, lon: 19.62 },
    haslo: 'Zamki na skałach i Pustynia Błędowska',
    opis: [
      'W małopolskiej części parku leżą Pustynia Błędowska, bukowe lasy i wapienne skały z ruinami średniowiecznych zamków.',
      'Przez park płynie Biała Przemsza. Najpierw wije się przez las, a potem przecina pustynię ze wschodu na zachód.',
    ],
    nazwaOd: 'Od zamków, które stoją na skałach jak orle gniazda.',
    zobacz: [
      { nazwa: 'Pustynia Błędowska', opis: 'Piaski naniosły tu wody topniejącego lądolodu.' },
      { nazwa: 'Zamek w Rabsztynie', opis: 'Częściowo odbudowane ruiny z XIV wieku.' },
      { nazwa: 'Zamek w Bydlinie', opis: 'Ruiny zamku obronnego z końca XIV wieku.' },
    ],
    zwierzeta: ['bóbr europejski', 'wydra', 'dudek', 'orzesznica', 'gniewosz plamisty'],
    rosliny: ['sosna', 'buk', 'obuwik pospolity', 'macierzanka piaskowa', 'rojownik pospolity'],
    rezerwaty: [
      { nazwa: 'Michałowiec', rok: 1959, opis: 'dużo obuwików, rzadkich storczyków' },
      { nazwa: 'Pazurek', rok: 2008, opis: 'buczyny i wapienne ostańce' },
      { nazwa: 'Góra Stołowa im. Ryszarda Malika', rok: 2021, opis: 'naturalne lasy bukowe i jaworowe' },
    ],
    ciekawostki: [
      'Pustynia Błędowska ma około 30 km², ale otwarte piaski zajmują dziś tylko około 7 km².',
      'Las na piaskach wycinano od średniowiecza, bo drewna potrzebowały kopalnie i huty koło Olkusza. Tak odsłoniła się pustynia.',
      'Szlak Orlich Gniazd łączy zamki między Krakowem a Częstochową. Ma ponad 160 km.',
    ],
    www: strona('park-krajobrazowy-orlich-gniazd'),
  },
  {
    id: 'wisnicko-lipnicki',
    nazwa: 'Wiśnicko-Lipnicki Park Krajobrazowy',
    krotka: 'Wiśnicko-Lipnicki',
    grupa: 'karpaty',
    rok: 1997,
    powierzchniaHa: 14230.79,
    kraina: 'Pogórze Wiśnickie',
    polozenie: 'Gminy Nowy Wiśnicz i Lipnica Murowana',
    oddzial: 'Tarnów',
    wsp: { lat: 49.88, lon: 20.49 },
    haslo: 'Pogórze pełne zabytków',
    opis: [
      'Na północy wzgórza są łagodne, a doliny szerokie. Na południu, koło Rajbrotu, stoki robią się strome, a potoki przypominają górskie.',
      'Przeważają tu pola, łąki i zarośla. Na wilgotnych łąkach rosną storczyki, a na zamku w Wiśniczu rozmnażają się podkowce małe, jedne z najrzadszych nietoperzy w Polsce.',
    ],
    nazwaOd: 'Od Nowego Wiśnicza i Lipnicy Murowanej. Park zajmuje dokładnie te dwie gminy.',
    zobacz: [
      { nazwa: 'Kościół św. Leonarda w Lipnicy Murowanej', opis: 'Drewniany, z końca XV wieku, na Liście światowego dziedzictwa UNESCO.' },
      { nazwa: 'Zamek w Nowym Wiśniczu', opis: 'Powstał w XIV wieku, później otoczono go bastionami.' },
      { nazwa: 'Kamień Grzyb', opis: 'Piaskowcowy grzyb skalny wysoki na około 7 metrów.' },
    ],
    zwierzeta: ['podkowiec mały', 'bóbr europejski', 'bocian czarny', 'kumak górski', 'paź królowej'],
    rosliny: ['buk', 'jodła', 'kukułka szerokolistna', 'lilia złotogłów', 'bobrek trójlistkowy'],
    rezerwaty: [
      { nazwa: 'Kamień Grzyb', rok: 1962, opis: 'skały z piaskowca i buczyna' },
    ],
    ciekawostki: [
      'Dworek „Koryznówka” należał do szwagra Jana Matejki, a malarz często tu bywał. Dziś jest w nim muzeum z jego pamiątkami.',
      'Dawny klasztor karmelitów bosych w Nowym Wiśniczu to dziś zakład karny.',
      'Kamienie Brodzińskiego to dziewięć skał w lesie między Lipnicą Górną a Rajbrotem. Najwyższa ma około 10 metrów.',
    ],
    www: strona('wisnicko-lipnicki-park-krajobrazowy'),
  },
  {
    id: 'ciezkowicko-roznowski',
    nazwa: 'Ciężkowicko-Rożnowski Park Krajobrazowy',
    krotka: 'Ciężkowicko-Rożnowski',
    grupa: 'karpaty',
    rok: 1995,
    powierzchniaHa: 18247.2,
    kraina: 'Pogórze Rożnowskie i Ciężkowickie',
    polozenie: 'Między doliną Dunajca a doliną Białej',
    oddzial: 'Tarnów',
    wsp: { lat: 49.8, lon: 20.85 },
    haslo: 'Kamienne miasto wśród lasów',
    opis: [
      'Zalesione wzgórza między Dunajcem a Białą. Miękkie skały zniszczyła erozja, a twarde piaskowce przetrwały jako ostańce o niezwykłych kształtach.',
      'Lasy zajmują około 45% parku, a rosną w nich głównie buki i jodły. Naliczono tu blisko 800 gatunków roślin naczyniowych i 16 gatunków nietoperzy.',
    ],
    nazwaOd: 'Park leży na dwóch pogórzach: Ciężkowickim i Rożnowskim.',
    zobacz: [
      { nazwa: 'Skamieniałe Miasto w Ciężkowicach', opis: 'Kilkadziesiąt piaskowcowych skał, chronionych od 1931 roku.' },
      { nazwa: 'Polichty', opis: 'Dolinka z lasem, łąką i stawem oraz ośrodek edukacji.' },
      { nazwa: 'Dwór w Kąśnej Dolnej', opis: 'Letni dom Ignacego Jana Paderewskiego.' },
    ],
    zwierzeta: ['podkowiec mały', 'popielica', 'bocian czarny', 'salamandra plamista', 'zmierzchnica trupia główka'],
    rosliny: ['buk', 'jodła', 'widłak goździsty', 'pióropusznik strusi', 'podrzeń żebrowiec'],
    rezerwaty: [
      { nazwa: 'Skamieniałe Miasto', rok: 1974, opis: 'skały z piaskowca, chronione już od 1931 roku' },
      { nazwa: 'Styr', rok: 1998, opis: 'naturalne lasy i przełom Paleśnianki' },
    ],
    ciekawostki: [
      'Piasek, z którego są skały Skamieniałego Miasta, osadził się na dnie morza. Mają one od kilku do kilkunastu metrów wysokości.',
      'Woda ze źródeł koło Policht ma dużo siarki i dlatego charakterystycznie pachnie.',
      'Koło Rudy Kameralnej wydobywano rudę żelaza, prawdopodobnie już w średniowieczu.',
    ],
    www: strona('ciezkowicko-roznowski-park-krajobrazowy'),
  },
  {
    id: 'pasma-brzanki',
    nazwa: 'Park Krajobrazowy Pasma Brzanki',
    krotka: 'Pasma Brzanki',
    grupa: 'karpaty',
    rok: 1995,
    powierzchniaHa: 12974.28,
    takze: 'podkarpackie',
    kraina: 'Pogórze Ciężkowickie',
    polozenie: 'Między doliną Białej a doliną Wisłoki',
    oddzial: 'Tarnów',
    wsp: { lat: 49.84, lon: 21.1 },
    haslo: 'Bukowe wzgórza między Białą a Wisłoką',
    opis: [
      'Niewysokie wzgórza pocięte głębokimi dolinami potoków. Najwyższa w parku jest Brzanka (534 m n.p.m.).',
      'Lasy, głównie bukowe z domieszką jodły, zajmują około 47% parku, a pola 32%. Stwierdzono tu ponad 140 gatunków ptaków.',
    ],
    nazwaOd: 'Tak nazywa się pasmo wzgórz, a Brzanka to najwyższy szczyt parku.',
    zobacz: [
      { nazwa: 'Brzanka', opis: 'Szczyt z wieżą widokową.' },
      { nazwa: 'Kościół w Żurowej', opis: 'Drewniany, z przełomu XVI i XVII wieku.' },
      { nazwa: 'Kościół w Jodłówce Tuchowskiej', opis: 'Drewniana świątynia z 1871 roku.' },
    ],
    zwierzeta: ['bóbr europejski', 'wydra', 'bocian czarny', 'kumak górski', 'orzesznica'],
    rosliny: ['buk', 'jodła', 'orlik pospolity', 'pokrzyk wilcza jagoda', 'języcznik zwyczajny'],
    rezerwaty: [],
    bezRezerwatow: 'W małopolskiej części parku nie ma rezerwatów. Siedem drzew i skał to pomniki przyrody, a cenne lasy chroni europejska sieć Natura 2000.',
    ciekawostki: [
      'Wyższy od Brzanki Liwocz (562 m n.p.m.) stoi tuż za granicą parku.',
      'Skały na grzbiecie, na przykład Ostry Kamień, powstały z osadów, które zebrały się na dnie morza.',
      'Drewniany kościół w Żurowej zbudowano w latach 1595–1602.',
    ],
    www: strona('park-krajobrazowy-pasma-brzanki'),
  },
  {
    id: 'popradzki',
    nazwa: 'Popradzki Park Krajobrazowy',
    krotka: 'Popradzki',
    grupa: 'karpaty',
    rok: 1987,
    powierzchniaHa: 53419.3,
    kraina: 'Beskid Sądecki',
    polozenie: 'Od Krynicy-Zdroju po Krościenko i od Starego Sącza po granicę ze Słowacją',
    oddzial: 'Rytro',
    wsp: { lat: 49.43, lon: 20.75 },
    haslo: 'Beskidzkie lasy i wody mineralne',
    opis: [
      'To największy park krajobrazowy Małopolski i jeden z największych w Polsce. Obejmuje większość Beskidu Sądeckiego, z pasmami Radziejowej i Jaworzyny Krynickiej.',
      'W rozległych lasach żyją niedźwiedź, wilk, ryś i żbik. Z ziemi wypływają wody mineralne, z których słyną uzdrowiska, między innymi Krynica-Zdrój i Muszyna.',
    ],
    nazwaOd: 'Od rzeki Poprad. Część parku leży w jej dolinie.',
    zobacz: [
      { nazwa: 'Radziejowa', opis: 'Najwyższy szczyt Beskidu Sądeckiego, z wieżą widokową.' },
      { nazwa: 'Mofeta w Złockiem', opis: 'Z ziemi uchodzi dwutlenek węgla, więc woda w potoku wygląda, jakby wrzała.' },
      { nazwa: 'Zamek w Rytrze', opis: 'Ruiny z przełomu XIII i XIV wieku nad doliną Popradu.' },
    ],
    zwierzeta: ['niedźwiedź brunatny', 'ryś', 'żbik', 'głuszec', 'niepylak mnemozyna'],
    rosliny: ['jodła', 'buk', 'świerk', 'pierwiosnek omączony', 'cebulica dwulistna'],
    rezerwaty: [
      { nazwa: 'Las Lipowy Obrożyska', rok: 1919, opis: 'las lipowo-grabowy' },
      { nazwa: 'Baniska', rok: 1924, opis: 'las jodłowo-bukowy' },
      { nazwa: 'Barnowiec', rok: 1924, opis: 'buczyna karpacka' },
      { nazwa: 'Łabowiec', rok: 1924, opis: 'las jodłowo-bukowy' },
      { nazwa: 'Uhryń', rok: 1924, opis: 'stary las bukowo-jodłowy' },
      { nazwa: 'Nad Kotelniczym Potokiem', rok: 1959, opis: 'buczyna karpacka' },
      { nazwa: 'Okopy Konfederackie', rok: 1963, opis: 'krajobraz i historia' },
      { nazwa: 'Pusta Wielka', rok: 1963, opis: 'las z reliktową sosną' },
      { nazwa: 'Kłodne nad Dunajcem', rok: 1964, opis: 'buczyny' },
      { nazwa: 'Hajnik', rok: 1974, opis: 'las jodłowy' },
      { nazwa: 'Wierchomla', rok: 1983, opis: 'las bukowo-jodłowy i skały' },
      { nazwa: 'Lembarczek', rok: 1985, opis: 'las jodłowo-bukowy' },
      { nazwa: 'Żebracze', rok: 1995, opis: 'las, rzadkie porosty i skały' },
    ],
    ciekawostki: [
      'Drewniana cerkiew w Powroźniku z początku XVII wieku jest od 2013 roku na Liście światowego dziedzictwa UNESCO.',
      'Las Lipowy Obrożyska w Muszynie objęto ochroną już w 1919 roku.',
      'W parku żyje wąż Eskulapa, bardzo rzadki w Polsce.',
    ],
    www: strona('popradzki-park-krajobrazowy'),
  },
  {
    id: 'beskidu-malego',
    nazwa: 'Park Krajobrazowy Beskidu Małego',
    krotka: 'Beskidu Małego',
    grupa: 'karpaty',
    rok: 1998,
    powierzchniaHa: 9061.13,
    takze: 'śląskie',
    kraina: 'Beskid Mały',
    polozenie: 'Między Andrychowem, doliną Skawy a Krzeszowem',
    oddzial: 'Rytro',
    wsp: { lat: 49.79, lon: 19.43 },
    haslo: 'Zalesione grzbiety nad Andrychowem',
    opis: [
      'To najmłodszy park krajobrazowy Małopolski, w dużej części zalesiony. W Małopolsce leży nieco ponad jedna trzecia parku, a reszta w województwie śląskim.',
      'Główny grzbiet biegnie od Przełęczy Kocierskiej przez Łamaną Skałę po Leskowiec. Dawniej królowały tu buki, a dziś przeważają lasy iglaste i mieszane.',
    ],
    nazwaOd: 'Od pasma górskiego Beskid Mały.',
    zobacz: [
      { nazwa: 'Leskowiec', opis: 'Szczyt z widokową polaną. Obok działa schronisko PTTK z 1932 roku.' },
      { nazwa: 'Madohora', opis: 'Rezerwat naturalnej buczyny pod szczytem Łamanej Skały.' },
      { nazwa: 'Kamieniołom w Inwałdzie', opis: 'Dawna kopalnia wapienia, dziś mocno zarośnięta.' },
    ],
    zwierzeta: ['wilk', 'ryś', 'puchacz', 'salamandra plamista', 'traszka karpacka'],
    rosliny: ['świerk', 'buk', 'jodła', 'tojad mocny', 'rosiczka okrągłolistna'],
    rezerwaty: [
      { nazwa: 'Madohora', rok: 1960, opis: 'buczyna karpacka i skały na szczycie Łamanej Skały' },
    ],
    ciekawostki: [
      'Na grzbietach rosną powyginane buki. Taki kształt nadały im wiatr i owce, które zgryzały gałęzie.',
      'Dzisiejszy Leskowiec nazywał się kiedyś Beskid, a Leskowcem był sąsiedni Groń Jana Pawła II. Nazwy zamieniono na mapach.',
      'W Inwałdzie wydobywano wapień co najmniej od początku XIX wieku do około 1936 roku.',
    ],
    www: strona('park-krajobrazowy-beskidu-malego'),
  },
];

export const parkKrajobrazowyZAdresu = (id: string | undefined) => KRAJOBRAZOWE.find((p) => p.id === id);

export const grupaPoId = (id: GrupaId) => GRUPY.find((g) => g.id === id)!;

/** W fiszkach i quizie identyfikatory mają przedrostek pk-, tak samo jak zdjęcia. */
export const krajobrazowyPoId = (id: string | undefined) => KRAJOBRAZOWE.find((p) => `pk-${p.id}` === id);

/** Podpowiedzi do zdjęć w fiszkach i quizie. Pomijamy zdjęcia, po których nie da się rozpoznać parku. */
export const WSKAZOWKI: Record<string, string> = {
  'pk-bielansko-tyniecki-1': 'Opactwo benedyktynów z XI wieku na skale nad Wisłą.',
  'pk-bielansko-tyniecki-2': 'Wąwóz ze skałkami w Lesie Wolskim.',
  'pk-dlubnianski-1': 'Rzeka, od której park ma nazwę. Zasila ją kilkadziesiąt źródeł.',
  'pk-dlubnianski-2': 'Romański kościół w Wysocicach.',
  'pk-dolinki-krakowskie-1': 'Brama Bolechowicka: dwie białe skały przy wejściu do wąwozu.',
  'pk-dolinki-krakowskie-2': 'Wodospad w Dolinie Będkowskiej.',
  'pk-rudnianski-1': 'Kajasówka, wapienny grzbiet wyniesiony wzdłuż uskoków.',
  'pk-rudnianski-2': 'Barokowy klasztor bernardynów w Alwerni.',
  'pk-tenczynski-1': 'Ruiny zamku z XIV wieku. Nazwa parku wiąże się z jego dawnymi właścicielami.',
  'pk-tenczynski-2': 'Dolina Mnikowska, przełom rzeki Sanki.',
  'pk-orlich-gniazd-1': 'Piaski naniesione przez wody topniejącego lądolodu.',
  'pk-orlich-gniazd-2': 'Zamek w Rabsztynie, zbudowany na wapiennej skale.',
  'pk-wisnicko-lipnicki-1': 'Drewniany kościół z XV wieku na Liście światowego dziedzictwa UNESCO.',
  'pk-wisnicko-lipnicki-2': 'Kamień Grzyb, piaskowcowa skała wysoka na około 7 metrów.',
  'pk-ciezkowicko-roznowski-1': 'Skamieniałe Miasto, grupa piaskowcowych skał.',
  'pk-pasma-brzanki-2': 'Wieża widokowa na szczycie o wysokości 534 m n.p.m.',
  'pk-popradzki-1': 'Ruiny zamku w Rytrze.',
  'pk-popradzki-2': 'Radziejowa, najwyższy szczyt Beskidu Sądeckiego.',
  'pk-beskidu-malego-1': 'Polana widokowa na Leskowcu.',
  'pk-beskidu-malego-2': 'Schronisko PTTK, które działa od 1932 roku.',
};

/** Miejsca, których nazwa zdradza park („Brzanka”) albo myli z sąsiednim („Zamek Tenczyn w Rudnie”). */
const NIE_DO_ZAGADKI = new Set([
  'Opactwo benedyktynów w Tyńcu',
  'Zamek Tenczyn w Rudnie',
  'Dolina Potoku Rudno',
  'Kościół św. Leonarda w Lipnicy Murowanej',
  'Zamek w Nowym Wiśniczu',
  'Skamieniałe Miasto w Ciężkowicach',
  'Brzanka',
]);

/** Miejsca, po których można odgadnąć park w fiszkach i quizie. */
export const MIEJSCA = KRAJOBRAZOWE.flatMap((park) => park.zobacz.filter((z) => !NIE_DO_ZAGADKI.has(z.nazwa)).map((z) => ({ ...z, park })));
