// All text och alla fakta nedan är hämtade från nuvarande glimraljus.se (dec 2026).
// Bilderna ligger kvar i WordPress mediabibliotek tills vidare – byt UPLOADS
// till '/bilder/' när filerna flyttats in i /public/bilder.
export const UPLOADS = 'https://glimraljus.se/wp-content/uploads/';
// Använd alltid originalfilen (största versionen i WordPress), inte nedskalade -768x1024-varianter.
// Hero-bilden har egen srcset och skickar sina storlekar med full: true.
export const img = (path: string, full = false) =>
  path.startsWith('http') ? path : UPLOADS + (full ? path : path.replace(/-\d{2,4}x\d{2,4}(\.\w+)$/, '$1'));

export const contact = {
  company: 'Glimra Ljusdesign',
  person: 'Kristina Karlberg',
  role: 'Ljusdesigner och utbildad ljustekniker',
  phone: '073-776 19 22',
  phoneHref: 'tel:+46737761922',
  email: 'kristina@glimraljus.se',
  street: 'Tånguddsbacken 26',
  zip: '426 72',
  city: 'Västra Frölunda',
  area: 'Nya Varvet i Göteborg',
  instagram: 'https://instagram.com/glimraljusdesign',
  facebook: 'https://facebook.com/Glimra-Ljusdesign-103935878361321',
};

// Huvudbilder för tidsläget. Skymning är grundbilden i index.astro. Saknas dag eller natt simuleras
// de med filter. Lägg in riktiga bilder på samma trädgård här (sökväg som för övriga bilder)
// så fadar sajten mellan dem i stället.
export const heroBilder: { dag?: string; natt?: string } = {};

export const nav = [
  {
    label: 'Tjänster',
    href: '/tjanster/',
    children: [
      { label: 'Ljusrådgivning', href: '/tjanster/ljusradgivning/' },
      { label: 'Inomhusbelysning', href: '/tjanster/inomhusbelysning/' },
      { label: 'Utomhusbelysning', href: '/tjanster/utomhusbelysning/' },
    ],
  },
  { label: 'Projekt', href: '/projekt/' },
  { label: 'Guider', href: '/guider/' },
  { label: 'Om Kristina', href: '/om-glimra-ljusdesign-i-goteborg/' },
  { label: 'Kontakt', href: '/kontakt/' },
];


export const pressPdf = img('2026/10/glimra-ljusdesign-i-allt-om-tradgard-pdf.pdf');

export type Service = {
  slug: string;
  title: string;
  short: string;
  price: string;
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    slug: 'utomhusbelysning',
    title: 'Utomhusbelysning',
    short: 'Trädgårdar, fasader, entréer och innergårdar. Tryggt, bländfritt och vackert året runt.',
    price: 'Belysningsplan efter offert',
    image: '2026/10/orgryte-3-scaled-1-768x1024.webp',
    alt: 'Strålkastare med varmt ljus som lyser upp ett träd med röda höstfärger.',
  },
  {
    slug: 'ljusradgivning',
    title: 'Ljusrådgivning',
    short: 'Bolla idéer med en ljusdesigner – på plats med provarmaturer eller online utifrån bilder och ritningar.',
    price: 'Från 3 000 kr · online 2 500 kr',
    image: '2026/10/tjanster-ljusradgivning-provbelysning.webp',
    alt: 'Ljusdesigner som provbelyser med en ledlist och visar hur ljuset kan se ut.',
  },
  {
    slug: 'inomhusbelysning',
    title: 'Inomhusbelysning',
    short: 'Belysningsplanering för hem, kontor, butiker, caféer och restauranger – inför renovering eller nybygge.',
    price: 'Belysningsplan efter offert',
    image: '2026/11/bokhylla-belysning-vardagsrum.jpg',
    alt: 'Belysning integrerad i bokhylla i ett vardagsrum med varm färgtemperatur.',
  },
];

export type Testimonial = { quote: string; name: string; project?: string };

// Citaten är ordagranna från nuvarande sajt, med stavfel rättade
// ("nöjd mer" → "nöjd med", dubbla punkter och avslutande bindestreck borttagna).
export const testimonials: Record<string, Testimonial> = {
  ellinor: {
    quote: 'Det blev ännu finare än vad jag kunde föreställa mig! Vilken skillnad mot att titta ut i mörker. Nu vill jag bara vara utomhus och ha trädgårdsfester på kvällarna.',
    name: 'Ellinor i Stenungsund',
  },
  maria: {
    quote: 'Vi är väldigt nöjda med belysningen och proffsigt utfört arbete.',
    name: 'Maria och Håkon, Göteborg',
  },
  premtime: {
    quote: 'Tack! Jag är jättenöjd med det nya ljuset i caféet och butiken.',
    name: 'Premtime, föreståndare för Bakat café och bageributik, Frölunda torg',
    project: 'bakat-frolunda-torg',
  },
  maja: {
    quote: 'Många har påpekat hur fint det har blivit. Och det är det verkligen, mönstret på husväggen och det varma ljuset på hasseln och blåregnet. Nu ikväll när det är stilla, lyser det så vackert och stämningsfullt i trädgården, njuter av det. Känns som en eloge till det hundraåriga huset.',
    name: 'Maja i Långedrag',
  },
  sune: {
    quote: 'Det har varit en spännande och otroligt lärorik resa att ta del av dina tankar och förslag.',
    name: 'Sune i Sätila',
  },
  anders: {
    quote: 'Jag sparade pengar på att anlita dig! Annars hade jag lagt ner massa tid och köpt lampor som jag inte blivit nöjd med – och ändå aldrig fått till det fantastiska resultatet.',
    name: 'Anders, Näset i Västra Frölunda',
  },
  mia: {
    quote: 'Kristina är väldigt professionell och har hög kompetens. Man märker att hon brinner för det hon gör och inkluderar oss som kunder genom att vara lyhörd på hur vi vill ha det.',
    name: 'Mia och Douglas, Nya Varvet i Göteborg',
  },
};

export type Photo = { src: string; alt: string; tall?: boolean };
export type Project = {
  slug: string;
  title: string;
  place: string;
  category: 'Inomhus' | 'Trädgård' | 'Fasad' | 'Butik' | 'BRF';
  kicker: string;
  card: string;
  cardAlt: string;
  lead: string;
  body: string[];
  credits: { label: string; value: string }[];
  photos: Photo[];
  seoTitle: string;
  /** Korta fakta som visas på projektkortet. Hämtade ur projektets egen text. */
  facts?: string[];
};

export const projects: Project[] = [
  {
    slug: 'interiorbelysning-villa-vassingso-i-onsala',
    facts: ['Från byggstart', 'Varmt ljus, hög färgåtergivning'],
    title: 'Villa Vässingsö',
    place: 'Onsala',
    category: 'Inomhus',
    kicker: 'Belysningsplanering för nybyggd villa',
    card: '2026/11/inredning-belysning-vardagsrum-812x1024.jpg',
    cardAlt: 'Vardagsrum med ryggåstak och strålkastare som går att reglera i tre steg.',
    seoTitle: 'Interiörbelysning, Villa Vässingsö i Onsala',
    lead: 'I detta projekt har vi varit med från byggstart och genom en nära dialog med kunden tagit fram en skräddarsydd belysningsplan efter familjens behov.',
    body: [
      'För funktionsbelysning i exempelvis badrum, hall, tvättstuga och grovkök har spotlights med invisible black-funktion använts. Det är ljuset som får tala, medan själva ljuskällan i spotlighten syns så lite som möjligt och ger en behaglig och bländfri miljö.',
      'Eftersom den exakta möbleringen och tavelplaceringar inte var helt klara under planeringsstadiet, föll valet på flexibla strålkastare som också passar utmärkt till husets ryggåstak i vardagsrum och kök. Strålkastarna kan fällas ut helt för att exempelvis belysa tavlor, ställas in halv infällt eller skjutas in helt så att de fungerar som diskreta spotlights direkt i taket. Det ger kunden full frihet att ändra om i hemmet både nu och i framtiden.',
      'Genomgående i hela huset har vi arbetat med ett varmt ljus med hög färgåtergivning, som gör materialvalen rättvisa och skapar en inbjudande stämning.',
    ],
    credits: [
      { label: 'Ljusdesign', value: 'Glimra Ljusdesign' },
      { label: 'Beställare', value: 'Privatkund' },
    ],
    photos: [
      { src: '2026/11/inredning-belysning-vardagsrum-812x1024.jpg', alt: 'Vardagsrum med ryggåstak och strålkastare som går att reglera i tre steg.', tall: true },
      { src: '2026/11/belysning-vardagsrum-taklampa.jpg', alt: 'Taklampa i kombination med strålkastare som skapar stämning och ger tavelbelysning i vardagsrum.' },
      { src: '2026/11/belysning-matbord-villa2.jpg', alt: 'Nedpendlad armatur över matbord som påminner om växtligheten utanför huset.' },
      { src: '2026/11/interior-koksbelysning.jpg', alt: 'Belysning över köksö som kompletteras med strålkastare för tillräckligt arbetsljus.' },
      { src: '2026/11/stralkastare-kok-villa.jpg', alt: 'Strålkastare i kök som ger arbetsljus och skapar rumslighet.' },
      { src: '2026/11/belysning-oppenspis-villa-768x1024.jpg', alt: 'Den öppna spisen ljussätts med varmt riktat ljus från strålkastare i taket.', tall: true },
      { src: '2026/11/belysning.stralkastare-sovrum2-768x576.jpg', alt: 'Sovrumsbelysning och riktbara strålkastare som lyfter fram en bokhylla i varm träton.' },
      { src: '2026/11/gardin-belysning-sovrum.jpg', alt: 'Infällda spotlights som gardinbelysning. De varma tonerna i tyget lyfts fram.' },
      { src: '2026/11/spotlights-tak-hall2.jpg', alt: 'Infällda spotlights med invisible black-funktion som korridorbelysning.' },
      { src: '2026/11/belysning-hall-taklampa.jpg', alt: 'Välkomnande ljus i hallen med en stämningsfull lampa i trä.' },
      { src: '2026/11/belysning-badrum-villa.jpg', alt: 'Badrum med diskret varmt ljus mot väggar och armaturer på sidorna av spegeln.' },
      { src: '2026/11/bokhylla-belysning-vardagsrum.jpg', alt: 'Ledlister med varm färgtemperatur integrerade i bokhylla.' },
    ],
  },
  {
    slug: 'tradgard-naset-i-goteborg',
    facts: ['Bländfritt ljus', 'Olika färgtemperaturer', 'Installation: MAELAB'],
    title: 'Villaträdgård på Näset',
    place: 'Göteborg',
    category: 'Trädgård',
    kicker: 'Villaträdgård i nytt ljus',
    card: '2026/10/naset-1-1-scaled-1-768x1024.webp',
    cardAlt: 'En trappa vid ett berg och en staty får både ett funktionellt och vackert ljus.',
    seoTitle: 'Trädgårdsbelysning på Näset, Göteborg',
    lead: 'En sagoträdgård som förtjänar att synas och få liv även när det är mörkt ute.',
    body: [
      'Ljussättningen skapar siktlinjer inifrån rummen i huset. Trädgården blir en magisk plats att gå ut och njuta av även när skymningen har fallit. Ljusdesignen har utgått från att framhäva de speciella smultronställena i utemiljön.',
      'Vi har arbetat med olika färgtemperaturer och placeringar på strålkastare för att lyfta fram speciella objekt och vintergrön växtlighet. Som alltid är fokus på bländfritt ljus, behagliga ljusstyrkor och ljusstyrning som anpassas till användning av trädgården.',
    ],
    credits: [
      { label: 'Ljusdesign', value: 'Glimra Ljusdesign' },
      { label: 'Beställare', value: 'Privatkund' },
      { label: 'Installation', value: 'MAELAB' },
    ],
    photos: [
      { src: '2026/10/naset-4-scaled-1-768x1024.webp', alt: 'Ett bergsparti med en staty har ljussatts och ljusslingor placerats i ett växthus.', tall: true },
      { src: '2026/10/naset-3-scaled-1-768x1024.webp', alt: 'Högt gräs och ett silverpäronträd belysta vid uteplatsen.', tall: true },
      { src: '2026/10/Naset-2-scaled-1-768x1223.webp', alt: 'Låga pollare ger trädgården ljus och stämning på kvällen.', tall: true },
      { src: '2026/10/naset-1-1-scaled-1-768x1024.webp', alt: 'En trappa vid ett berg och en staty får både funktionellt och vackert ljus.', tall: true },
    ],
  },
  {
    slug: 'bakat-frolunda-torg',
    facts: ['Hög färgåtergivning', 'Arbetsljus för personalen'],
    title: 'Bakat',
    place: 'Frölunda torg',
    category: 'Butik',
    kicker: 'Butiks- och cafébelysning',
    card: '2026/10/baka-2-scaled-1-768x1024.webp',
    cardAlt: 'Strålkastare med hög färgåtergivning lyfter fram bakverken i hyllorna.',
    seoTitle: 'Belysning för café & bageri på Frölunda torg',
    lead: 'Funktions- och dekorationsbelysning för att lyfta fram bagerivarorna i butiken, skapa bättre arbetsljus för personalen och trevlig belysning för fikande kunder.',
    body: [
      'Här har vi arbetat med ljuskällor och strålkastare som har väldigt hög färgåtergivning. Bullar, bröd och andra bakverk ska synas med sina rätta färger och former.',
      'Placeringar av armaturer och riktning av strålkastare har varit viktiga moment, för att undvika bländning. Ljussättningen ska också underlätta för kunden att hitta rätt bland varorna.',
    ],
    credits: [
      { label: 'Ljusdesign', value: 'Glimra Ljusdesign' },
      { label: 'Beställare', value: 'BAKAT bageri & konditori' },
    ],
    photos: [
      { src: '2026/10/baka-1-scaled-1-768x1024.webp', alt: 'Försäljningsdisken med diskret ledlist för arbetsljus.', tall: true },
      { src: '2026/10/baka-2-scaled-1-768x1024.webp', alt: 'Strålkastare med hög färgåtergivning lyfter fram bakverk och drycker.', tall: true },
      { src: '2026/10/baka-4-scaled-1-768x1024.webp', alt: 'Nedpendlade glaslampor ger varmt ljus i butiksfönstret.', tall: true },
      { src: '2026/10/baka-5-scaled-1-768x1024.webp', alt: 'Ljussättning som lyfter fram bröd och bakverk.', tall: true },
      { src: '2026/10/baka-6-scaled-1-768x1024.webp', alt: 'Butiksbelysning som återger korrekta färger och texturer.', tall: true },
      { src: '2026/10/baka-3-scaled-1-768x1024.webp', alt: 'Glaslampor i bronsfärgat glas innan de hängs upp.', tall: true },
    ],
  },
  {
    slug: 'tradgard-orgryte-i-goteborg',
    facts: ['Trygga gångstigar och trappor', 'Utsikt inifrån huset', 'Installation: MAELAB'],
    title: 'Trädgård i Örgryte',
    place: 'Göteborg',
    category: 'Trädgård',
    kicker: 'Ljussättning av privat trädgård',
    card: '2026/10/orgryte-2-scaled-1-768x1024.webp',
    cardAlt: 'Ljussättning i trädgård som skapar rumslighet och lyfter fram grönskan.',
    seoTitle: 'Trädgårdsbelysning i Örgryte, Göteborg',
    lead: 'En vacker trädgård som kunden kan njuta av året runt.',
    body: [
      'Många fina utblickar inifrån huset gör att såväl inomhus- som utomhusmiljön upplevs som större och luftigare. I stället för att titta ut på mörker möts du av en vacker ”tavla” och kan följa årstiderna i trädgården inifrån – ibland med sprakande höstfärger.',
      'Ljussättningen i trädgården är också skapad för att öka tryggheten på en stor mörk tomt och för att ge ljus på gångstigar och trappor.',
    ],
    credits: [
      { label: 'Ljusdesign', value: 'Glimra Ljusdesign' },
      { label: 'Beställare', value: 'Privatkund' },
      { label: 'Installation', value: 'MAELAB' },
    ],
    photos: [
      { src: '2026/10/orgryte-3-scaled-1-768x1024.webp', alt: 'Strålkastare med varmt ljus lyser upp ett träd med röda höstfärger.', tall: true },
      { src: '2026/10/orgryte-6-scaled-1-768x1024.webp', alt: 'Ljuset skapar djup mellan olika höjder och avstånd i utemiljön.', tall: true },
      { src: '2026/10/Orgryte-Corten-slapljus-orgryte-scaled-1-768x1152.webp', alt: 'Staket av corten som upplevs glödande med varm ljussättning.', tall: true },
      { src: '2026/10/orgryte-1-scaled-1-768x1024.webp', alt: 'En liten svart trädgårdspollare sprider varmt ljus över växter och blommor.', tall: true },
      { src: '2026/10/orgryte-5-scaled-1-768x1152.webp', alt: 'Belysningen lyfter fram höstfärgerna i trädgården.', tall: true },
      { src: '2026/10/Jag-och-hosttrad-orgryte-4-scaled-1-768x1152.webp', alt: 'Ljusdesigner Kristina Karlberg vid ett ljussatt höstträd.', tall: true },
    ],
  },
  {
    slug: 'fasadbelysning-askim-i-goteborg',
    facts: ['Provbelysning på plats', 'Dimbart, varm färgtemperatur', 'Installation: Liljebergs El'],
    title: 'Fasadbelysning i Askim',
    place: 'Göteborg',
    category: 'Fasad',
    kicker: 'Fasadarmaturer och entrébelysning',
    card: '2026/10/Fasadbelysning-Askim-scaled-1-768x1024.jpg',
    cardAlt: 'Fasadbelysning med ljuslyktor på ett hus i New England-stil.',
    seoTitle: 'Fasadbelysning i Askim, Göteborg',
    lead: 'Den här villan i New England-stil låg dold i mörkret under kvällstid.',
    body: [
      'Tillsammans med kunden gjorde vi en provbelysning för att hitta fram till rätt stil och placeringar på fasadarmaturer. Valet blev lyktbelysning med dimbara ljuskällor som har varm färgtemperatur. Den typen av ljussättning ger fin stämning och passar till husets karaktär.',
      'För att göra entrén mer välkomnande och synlig kompletterades fasadbelysningen med ljussättning av utvalda växter och träd. Även dessa strålkastare har varm och dimbar belysning. Den nya belysningen ger också ökad synbarhet på gångstigen och gör att entrén till villan känns tryggare kvällstid.',
    ],
    credits: [
      { label: 'Ljusdesign', value: 'Glimra Ljusdesign' },
      { label: 'Beställare', value: 'Privatkund' },
      { label: 'Installation', value: 'Liljebergs El' },
    ],
    photos: [
      { src: '2026/10/Fasadbelysning-Askim-scaled-1-768x1024.jpg', alt: 'Fasadbelysning med ljuslyktor på ett hus i New England-stil.', tall: true },
      { src: '2026/10/Fasadarmaturer-Askim-scaled-1-768x1024.jpg', alt: 'Fasadbelysning kompletterad med ljussättning av växter vid entrén.', tall: true },
      { src: '2026/10/Tradgardsbelysning-Askim-scaled-1-768x1024.jpg', alt: 'Trädgårdsbelysning som gör entrén välkomnande.', tall: true },
      { src: '2026/10/Fasadarmaturer-uteplats-3-Askim-scaled-1-768x1024.jpg', alt: 'Uteplatsen kan användas på kvällen tack vare lyktorna på fasaden.', tall: true },
      { src: '2026/10/Fasadarmaturer-uteplats-Askim-scaled-1-768x1024.jpg', alt: 'Uteplats med ljuslyktor som skapar en varm stämning.', tall: true },
    ],
  },
  {
    slug: 'brf-ojersjo-partille',
    facts: ['Två innergårdar', 'Ljus på befintlig växtlighet', 'Mindre risk för fallskador'],
    title: 'BRF Öjersjö',
    place: 'Partille',
    category: 'BRF',
    kicker: 'Ljussättning av bostadsrättsförening',
    card: '2026/10/ojersjo-2-1-scaled-1-768x1024.webp',
    cardAlt: 'Stämningsfull ljussättning av innergård i bostadsrättsförening.',
    seoTitle: 'Belysning för BRF Öjersjö i Partille',
    lead: 'Välkommen hem till en vackert upplyst innergård!',
    body: [
      'Utgångspunkten för projektet var två mörka innergårdar med otillräcklig belysning, med risk för att de boende skadar sig för att de inte ser sittbänkar och andra föremål i mörker. Ljussättningen har haft fokus på att innergårdarna ska bli ljusare under kvälls- och nattetid, både för att göra utomhusmiljöerna mer välkomnande och mysiga, men även för att förhindra fallskador och öka tryggheten.',
      'I stället för att installera nya lyktstolpar eller fler pollare har ljusdesignen syftat till att ta fram det som redan finns naturligt på innergårdarna – den vackra växtligheten. De boende kan också njuta av ljussättningen inifrån sina lägenheter. Placeringar av strålkastare och rätt ljusstyrka har varit viktigt för att skapa en bländfri och vacker belysning.',
    ],
    credits: [
      { label: 'Ljusdesign', value: 'Glimra Ljusdesign' },
      { label: 'Beställare', value: 'HSB Brf Öjersjö' },
    ],
    photos: [
      { src: '2026/10/ojersjo-2-1-scaled-1-768x1024.webp', alt: 'Stämningsfull ljussättning av innergård.', tall: true },
      { src: '2026/10/ojersjo-3-scaled-1-768x1024.webp', alt: 'Innergården har fått träd och växter upplysta som komplement till låga pollare.', tall: true },
      { src: '2026/10/ojesrjo-1-scaled-1-768x1024.webp', alt: 'De boende möts av välkomnande ljus på träd och växter.', tall: true },
      { src: '2026/10/tebelysning-innergard-brf.jpg', alt: 'Välkomnande belysning vid föreningens entré.' },
    ],
  },
];

export type GuideSection = { h: string; p: string[] };
export type Guide = {
  slug: string;
  title: string;
  kicker: string;
  lead: string;
  image: string;
  imageAlt: string;
  sections: GuideSection[];
  service: string;
  projects: string[];
  date: string;
};

// Guidernas innehåll bygger på sådant som redan står på sajten (frågor och svar, projektbeskrivningar,
// reportaget i Allt om trädgård). UTKAST: Kristina ska läsa och godkänna texterna innan lansering.
export const guides: Guide[] = [
  {
    slug: 'ljus-i-tradgarden',
    title: 'Ljus i trädgården',
    kicker: 'Så lyfter du fram det som är vackert, utan att blända',
    lead: 'Oftast behövs inte mängder med strålkastare. Det är ett träd, ett berg eller en stenmur som lyfts fram med rätt ljus.',
    image: '2026/10/orgryte-3-scaled-1-768x1024.webp',
    imageAlt: 'Strålkastare med varmt ljus som lyser upp ett träd med röda höstfärger.',
    service: 'utomhusbelysning',
    projects: ['tradgard-orgryte-i-goteborg', 'tradgard-naset-i-goteborg'],
    date: '2026-12-03',
    sections: [
      { h: 'Börja med utsikten inifrån', p: ['Titta ut från rummen där du sitter på kvällarna. I stället för att möta mörker kan du få en vacker tavla som följer årstiderna, med allt från sprakande höstfärger till vintergrön växtlighet. Därför planerar vi ljuset från både inne och ute.'] },
      { h: 'Låt ljuset ta fram något, inte lysa upp allt', p: ['Välj några få saker som får stå i centrum, till exempel ett träd, en stenmur eller en staty. Ljus på olika höjder och avstånd skapar djup i utemiljön.'] },
      { h: 'Undvik bländning, välj varmt ljus', p: ['Armaturerna ska placeras och riktas så att ljuskällan inte syns. Färgtemperatur och färgåtergivning påverkar hur växter och material upplevs, och varmt ljus med hög färgåtergivning ger oftast ett mer inbjudande resultat.'] },
      { h: 'Tänk på trygghet, klimat och djur', p: ['Gångstigar och trappor behöver ljus för att det ska kännas tryggt och för att ingen ska snubbla. Nära kusten måste armaturerna tåla tuffa väderförhållanden. Ljussätt också med hänsyn till insekter och nattlevande djur.'] },
      { h: 'Provbelys innan du köper', p: ['Placeringar och ljusstyrka är lättare att bedöma på plats i mörkret än på en ritning. Därför provbelyser vi med provarmaturer innan något installeras, och det minskar risken för felköp.'] },
    ],
  },
  {
    slug: 'fasad-och-entre',
    title: 'Fasad och entré',
    kicker: 'Ljus som välkomnar och gör vägen fram trygg',
    lead: 'Ett hus som ligger dolt i mörkret kan bli välkomnande med några rätt valda armaturer.',
    image: '2026/10/Fasadbelysning-Askim-scaled-1-768x1024.jpg',
    imageAlt: 'Fasadbelysning med ljuslyktor på ett hus i New England-stil.',
    service: 'utomhusbelysning',
    projects: ['fasadbelysning-askim-i-goteborg', 'brf-ojersjo-partille'],
    date: '2026-12-03',
    sections: [
      { h: 'Välj stil efter husets karaktär', p: ['Armaturerna på fasaden syns även på dagen, så de ska passa husets uttryck. På en villa i New England-stil blev valet lyktor.'] },
      { h: 'Dimbart och varmt', p: ['Dimbara ljuskällor med varm färgtemperatur ger en fin stämning och gör att du kan anpassa ljuset efter kväll, årstid och tillfälle.'] },
      { h: 'Led fram med växter och träd', p: ['Ljus på utvalda växter och träd gör entrén mer synlig och välkomnande. Samtidigt blir gångstigen lättare att se, och det känns tryggare att komma hem på kvällen.'] },
      { h: 'Gemensamma utemiljöer', p: ['För bostadsrättsföreningar handlar det ofta om tryggheten. Mörka innergårdar kan göra att boende snubblar eller inte ser sittbänkar. I BRF Öjersjö lyfte vi i stället fram växtligheten som redan fanns, utan nya lyktstolpar eller fler pollare.'] },
    ],
  },
  {
    slug: 'ljus-hemma-vid-renovering',
    title: 'Ljus hemma vid renovering',
    kicker: 'Planera belysningen innan elektrikern drar kablar',
    lead: 'Ju tidigare belysningen planeras, desto friare blir du att placera armaturer och uttag där de gör bäst nytta.',
    image: '2026/11/inredning-belysning-vardagsrum-812x1024.jpg',
    imageAlt: 'Vardagsrum med ryggåstak och strålkastare som går att reglera i tre steg.',
    service: 'inomhusbelysning',
    projects: ['interiorbelysning-villa-vassingso-i-onsala'],
    date: '2026-12-03',
    sections: [
      { h: 'Kontakta en ljusdesigner tidigt', p: ['Det bästa är att börja planera i god tid innan elektrikern ska dra rör och kablar. Då kan du välja exakt de armaturer och den ljusstyrning som passar, och du hinner fundera igenom olika alternativ.'] },
      { h: 'Flexibelt när möbleringen inte är klar', p: ['Om möbler och tavlor inte är placerade ännu fungerar riktbara strålkastare bra, till exempel i ett ryggåstak. Då kan ljuset justeras när rummet tagit form.'] },
      { h: 'Diskreta spotlights där funktionen räknas', p: ['I badrum, hall, tvättstuga och grovkök passar spotlights där själva ljuskällan syns så lite som möjligt. Det är ljuset som ska tala, inte armaturen.'] },
      { h: 'Varmt ljus med hög färgåtergivning', p: ['Genom hela huset gör varmt ljus med hög färgåtergivning att material, träd och färger visas som de är, och det skapar en inbjudande stämning.'] },
    ],
  },
];

export const faq = [
  {
    q: 'Vilka tjänster erbjuder ni?',
    a: 'Glimra Ljusdesign erbjuder professionell ljusplanering med belysningsförslag för både inomhus- och utomhusmiljöer. Vi ger också ljusrådgivning på plats eller online. Vid behov kan vi även göra provbelysningar på plats för att kunden ska få en realistisk uppfattning om hur slutresultatet blir. Ljus handlar mycket om upplevelse!',
  },
  {
    q: 'Arbetar ni både med privata och kommersiella kunder?',
    a: 'Ja, vi jobbar med allt från ljusrådgivning och belysningsplanering för lägenheter, villor och trädgårdar – till miljöer som bostadsrättsföreningar, butiker, caféer, restauranger eller kontor. Vi gör också utomhusuppdrag för exempelvis innergårdar, gångstråk och parker.',
  },
  {
    q: 'Vilka områden jobbar ni i?',
    a: 'Vi är baserade i Nya Varvet i Göteborg och arbetar oftast inom cirka 10 mil från Göteborgsregionen. Exempel på platser där vi utfört uppdrag är Kungsbacka, Kullavik, Särö, Hovås, Askim, Västra Frölunda, Göteborg, Örgryte, Torslanda, Kungälv, Ale, Stenungsund, Lerum, Mölnlycke, Kinna, Varberg och Partille. Finns du längre bort och har ett spännande projekt så tveka inte att höra av dig – vi brukar hitta en lösning.',
  },
  {
    q: 'Hur går processen till för att anlita er för ett belysningsförslag?',
    a: 'Vi brukar börja med ett fysiskt möte eller online, där vi lyssnar på dina idéer och behov. Vi berättar om vad som är grundläggande för en bra ljussättning och vad vi tänker kan vara viktigt i ditt projekt. Därefter skräddarsys uppdragets innehåll efter dina behov. Vi lämnar ett prisförslag, en tydlig beskrivning av arbetsgången och när uppdraget beräknas att vara klart.',
  },
  {
    q: 'Vilka typer av belysningsförslag tar ni fram? Har ni någon särskild stil?',
    a: 'Det är viktigt för oss att belysningen passar för platsen och vi är måna om att vara lyhörda för dina önskemål genom hela uppdraget. Varje projekt är unikt! I vissa projekt, till exempel i kustnära områden, är det viktigt att armaturvalen anpassas till att klara tuffa väderförhållanden. I andra projekt där exempelvis butiksvaror eller tavlor ska ljussättas föreslår vi armaturer med hög färgåtergivning.',
  },
  {
    q: 'Kan ni även köpa in armaturer?',
    a: 'Ja, om ni vill det. Vi har ett stort kontaktnät bland belysningsleverantörer och kan ofta få fram förmånligare priser än i vanlig handel. Glimra Ljusdesign kan också köpa in armaturer från belysningsdistributörer som enbart säljer produkter till yrkesverksamma inom el- och ljusbranschen. Vi kan därför erbjuda ett väldigt brett utbud av armaturer och är inte knutna till någon särskild leverantör. I varje projekt väljer vi ut de armaturer som passar bäst till ljusförslaget.',
  },
  {
    q: 'Vad är skillnaden på en ljusdesigner och en elektriker?',
    a: 'En ljusdesigner är expert på hur rum och platser ska ljussättas för att skapa rätt atmosfär och funktion. Som ljusdesigner har man kunskap om hur olika typer av ljus påverkar människan. En elektriker fokuserar mer på det tekniska, till exempel genom att installera armaturer och dra ledningar. För bästa slutresultat samarbetar Glimra Ljusdesign med duktiga elektriker, som ser till att föreslagen belysning blir säkert och professionellt installerad.',
  },
  {
    q: 'Hur bokar jag en konsultation med er?',
    a: 'Du kan enkelt boka via kontaktformuläret här på sidan eller genom att kontakta oss direkt via telefon 073-776 19 22 eller mejl kristina@glimraljus.se.',
  },
  {
    q: 'Vad kostar en ljuskonsultation eller belysningsplan?',
    a: 'En ljuskonsultation på plats i till exempel bostaden, trädgården eller på kontoret kostar från 3 000 kr inkl. moms och pågår ca 1–1,5 timme. Då har jag även med mig provarmaturer för att visa exempel på hur olika typer av ljussättningar upplevs i den befintliga miljön. Om du inte bor i Göteborg med omnejd eller enbart vill ha belysningsrådgivning utifrån bilder eller skisser går det också att göra konsultationen online. Priset för en timmes ljuskonsultation online är 2 500 kr inkl. moms. Om du vill ha en färdig belysningsplan, till exempel vid nybyggnation eller renovering, beräknas priset utifrån omfattning. Hör av dig, så ger vi dig ett prisförslag.',
  },
  {
    q: 'När i bygg- eller renoveringsprocessen bör jag kontakta er?',
    a: 'Så tidigt som möjligt. Det bästa är att börja planera för belysning i god tid innan elektrikern ska börja dra rör och kablar. När vi kommer in tidigt finns friheten att placera armaturer och uttag där de har bäst funktion. Då finns också möjlighet att välja exakt de armaturer och den ljusstyrning som passar. Det är också bra att ha tid att fundera igenom olika alternativ! Belysningen kommer att framhäva arkitekturen och möblerna – det är viktigt att det känns rätt!',
  },
];

export const process = [
  { title: 'Kostnadsfritt telefonmöte', text: 'Berätta kort om ditt hem, din trädgård eller verksamhet. Vi pratar igenom vad du vill uppnå och vilken hjälp som passar.' },
  { title: 'Rådgivning på plats eller online', text: 'Vi lyssnar på dina idéer och behov. På plats har Kristina med sig provarmaturer så att du kan se och känna skillnaden direkt.' },
  { title: 'Prisförslag och belysningsplan', text: 'Du får ett prisförslag och en tydlig arbetsgång. Belysningsplanen innehåller placeringar, armaturförslag och ljusstyrning – med skisser och ritningar.' },
  { title: 'Provbelysning och installation', text: 'Vid behov provbelyser vi innan installation. Glimra samarbetar med duktiga elektriker som installerar säkert och professionellt.' },
];

export const posts = [
  {
    slug: 'stovlarna-pa-ut-pa-ljusuppdrag',
    title: 'Stövlarna på – ut på ljusuppdrag!',
    date: '2026-11-12',
    dateLabel: '12 november 2026',
    excerpt: 'På hösten har jag som allra flest utomhusuppdrag. Jag älskar att komma ut i en trädgård och lyfta fram vackra växter och detaljer med hjälp av ljus.',
    image: '2026/11/utrustning-elkablar-ljussattning-tradgard-768x1024.jpg',
    alt: 'Utrustning för provbelysning i trädgård: elkablar, provarmaturer och stövlar.',
    body: [
      'På hösten har jag som allra flest utomhusuppdrag. Jag älskar att komma ut i en trädgård och lyfta fram vackra växter och detaljer med hjälp av ljus. När jag jobbar utomhus har jag alltid med mig en mängd saker som elkablar, provarmaturer, mätinstrument, mobilkamera, skissblock och ett par rejäla stövlar.',
      'När kunderna ser all utrustning undrar de ibland vad som skiljer mig som ljusdesigner från en elektriker. Jag brukar svara att jag är expert på hur platser och rum kan ljussättas för att få rätt funktion och stämning. En elektriker fokuserar mer på det tekniska, genom att till exempel installera armaturer och dra kablar.',
      'Kanske är mitt jobb som ljusdesigner som allra bäst när jag befinner mig i en mörk höstträdgård och provbelyser. Skillnaden blir stor med väl valt ljus på växter, murar och altaner. Större än vad de flesta tror. Ljus handlar väldigt mycket om en upplevelse. Hoppas att vi ses i en trädgård framöver!',
    ],
  },
  {
    slug: 'hosten-ar-pa-intag-passa-pa-att-ljussatta-din-tradgard',
    title: 'Hösten är på intåg – passa på att ljussätta din trädgård',
    date: '2026-10-25',
    dateLabel: '25 oktober 2026',
    excerpt: 'När mörkret faller tidigare är det ett perfekt tillfälle att se över belysningen i trädgården – för både stämning och trygghet.',
    image: '2026/10/belysning-utomhus-trad.jpg-768x1152.jpg',
    alt: 'Ett träd i en trädgård belyst med varmt ljus en höstkväll.',
    body: [
      'När mörkret faller allt tidigare på eftermiddagen är det ett perfekt tillfälle att se över belysningen i trädgården. Med genomtänkt ljus blir trädgården en del av hemmet även under höst och vinter – något att njuta av från fönstret, inte bara en mörk yta utanför.',
      'Ljuset kan lyfta fram vackra träd och buskar, skapa djup och stämning och samtidigt göra gångvägar, trappor och entréer tryggare att röra sig på när det är mörkt. Hösten är också en bra tid att planera, eftersom vi kan provbelysa på plats tidigt på kvällen och se hur ljuset faktiskt kommer att upplevas.',
      'Vill du ha hjälp att komma igång? Boka en ljuskonsultation, så tittar vi tillsammans på hur din trädgård kan glimra i mörkret.',
    ],
  },
];
