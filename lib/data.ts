import type { Service, Project } from './types';

const img = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Services — taken directly from the live Skyline site, rewritten as premium copy. */
export const services: Service[] = [
  {
    slug: 'dakrenovatie', title: 'Complete Dakrenovaties',
    short: 'Een nieuw daksysteem dat 30+ jaar meegaat.',
    intro: 'Loslatende dakpannen, scheuren in de bedekking of terugkerende lekkages — een verouderd dak brengt stress en onverwachte kosten met zich mee. Onze dakrenovaties pakken het probleem bij de wortel aan: wij verwijderen de oude bedekking volledig en brengen een nieuw, duurzaam daksysteem aan met hoogwaardige materialen van gerenommeerde merken.',
    image: img('1763665814605-a6489a3bf2a0'),
    benefits: ['30+ jaar zorgeloos', 'Materialen van topmerken', 'Schriftelijke garantie op materiaal én arbeid', 'Hellend en plat'],
    process: ['Gratis dakinspectie', 'Heldere offerte', 'Volledige demontage', 'Nieuw daksysteem', 'Oplevering met garantie'],
    accent: 'copper',
  },
  {
    slug: 'platte-daken', title: 'Platte Daken',
    short: 'Specialist in EPDM & bitumen — waterdicht gegarandeerd.',
    intro: 'Een plat dak vraagt om specialistische kennis. Staand water, temperatuurschommelingen en UV-straling stellen hoge eisen aan de dakbedekking. Wij werken uitsluitend met bewezen systemen zoals EPDM-rubber en APP/SBS-bitumen, met een vlakke, naadloze afwerking en correcte waterafvoer.',
    image: img('1722619734320-9daad59bac19'),
    benefits: ['EPDM & APP/SBS-bitumen', 'Naadloze, vlakke afwerking', 'Correcte waterafvoer', 'Isolatie waar gewenst'],
    accent: 'sky',
  },
  {
    slug: 'gevelrenovatie', title: 'Gevelrenovatie',
    short: 'Bescherm uw woning van buitenaf — strak én waterdicht.',
    intro: 'Beschadigde gevelbekleding en verouderd voegwerk zijn niet alleen cosmetisch — ze laten vocht door naar de constructie. Ons team herstelt uw gevel vakkundig: van het vernieuwen van voegwerk en het vervangen van gevelbekleding tot het waterdicht maken van alle aansluitingen.',
    image: img('1637225999442-932102f63053'),
    benefits: ['Nieuw voegwerk', 'Vervangen gevelbekleding', 'Waterdichte aansluitingen', 'Jarenlange bescherming'],
    accent: 'copper',
  },
  {
    slug: 'lood-zinkwerk', title: 'Lood & Zinkwerk',
    short: 'De cruciale waterdichte aansluitingen op uw dak.',
    intro: 'Lood- en zinkwerk vormen de kritieke waterdichte aansluitingen — bij schoorstenen, dakramen, gevelovergangen en goten. Verouderd loodwerk is een van de meest voorkomende oorzaken van terugkerende lekkages. Wij vervangen loodslabben, zinken goten, kilgoten en dakrandafwerkingen met hoogwaardig materiaal dat tientallen jaren meegaat.',
    image: img('1677945451878-de79f98149c9'),
    benefits: ['Loodslabben & kilgoten', 'Zinken goten', 'Dakrandafwerking', 'Tientallen jaren mee'],
    accent: 'sky',
  },
  {
    slug: 'schoorsteen', title: 'Schoorsteen Renovatie & Verwijdering',
    short: 'Van waterdichte kap tot veilige verwijdering.',
    intro: 'Een verwaarloosde schoorsteen is een tikkende tijdbom: vochtinfiltratie leidt tot scheurvorming, loslatend voegwerk en uiteindelijk lekkages. Wij renoveren schoorstenen volledig — nieuw voegwerk, een waterdichte kap en complete afdichting. Niet meer in gebruik? Dan verwijderen wij hem veilig en herstellen de dakconstructie.',
    image: img('1768383235703-116d3ca7e2c3'),
    benefits: ['Nieuw voegwerk & kap', 'Complete afdichting', 'Veilige verwijdering', 'Volgens veiligheidsnormen'],
    accent: 'copper',
  },
  {
    slug: 'dakisolatie', title: 'Isoleren van Daken',
    short: 'Tot €3.250 ISDE-subsidie — wij regelen de aanvraag gratis.',
    intro: 'Een slecht geïsoleerd dak is de grootste energieverspiller in uw woning — tot 30% van uw warmte verdwijnt via het dak. Wij adviseren u over de meest geschikte methode, van PIR-platen tot gespoten PUR-schuim, en regelen uw ISDE-subsidieaanvraag gratis. Zo bespaart u honderden euro’s per jaar.',
    image: img('1607400201889-565b1ee75f8e'),
    benefits: ['Tot €3.250 ISDE-subsidie', 'PIR-platen of PUR-schuim', '€500–€2.500 besparing per jaar', 'Beter energielabel'],
    process: ['Advies op maat', 'Subsidiecheck', 'Aanvraag geregeld', 'Isolatie aangebracht', 'U bespaart'],
    accent: 'sky',
  },
  {
    slug: 'gratis-dakcheck', title: 'Gratis Dakcheck',
    short: 'Een €300–€500 inspectie, bij ons volledig gratis.',
    intro: 'De meeste dakproblemen zijn van buitenaf niet zichtbaar. Met onze gratis dakcheck komt een ervaren inspecteur langs om uw dak grondig te beoordelen. U ontvangt een helder rapport met foto’s, eerlijk advies en een indicatie van eventuele kosten — zonder verplichtingen.',
    image: img('1681049400158-0ff6249ac315'),
    benefits: ['Volledig gratis', 'Rapport met foto’s', 'Eerlijk advies', 'Geen verplichtingen'],
    accent: 'copper',
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/**
 * Representative project portfolio. The live site lists no individual projects,
 * so these are illustrative examples built from Skyline's real service types —
 * replace with genuine project data + photography before launch.
 */
export const projects: Project[] = [
  {
    slug: 'plat-dak-amsterdam-zuid', title: 'Plat dak vervangen', category: 'Plat dak',
    location: 'Amsterdam-Zuid', year: '2025', cover: img('1722619734320-9daad59bac19', 1600),
    gallery: [img('1771160014865-22dd9d5431bb', 1600), img('1607400201889-565b1ee75f8e', 1600), img('1722619734320-9daad59bac19', 1600)],
    summary: '45 m² versleten plat dak volledig vervangen inclusief nieuwe isolatie — in drie dagen.',
    scope: ['Demontage oude bedekking', 'EPDM-rubber', 'PIR-isolatie', 'Nieuwe dakranden'],
    duration: '3 dagen', result: 'Waterdicht, energiezuiniger en merkbaar lagere gasrekening.',
  },
  {
    slug: 'dakisolatie-subsidie-haarlem', title: 'Dakisolatie met subsidie', category: 'Isolatie',
    location: 'Haarlem', year: '2025', cover: img('1607400201889-565b1ee75f8e', 1600),
    gallery: [img('1768753517189-2dc2ae6cd3ba', 1600), img('1763665814605-a6489a3bf2a0', 1600), img('1607400201889-565b1ee75f8e', 1600)],
    summary: 'Complete dakisolatie inclusief ISDE-subsidieaanvraag — ruim €1.800 subsidie terug.',
    scope: ['Advies op maat', 'PIR-platen', 'ISDE-aanvraag geregeld'],
    duration: '2 weken van offerte tot oplevering', result: '€1.800 subsidie en een fors comfortabeler huis.',
  },
  {
    slug: 'loodwerk-schoorsteen-utrecht', title: 'Loodwerk & schoorsteen', category: 'Lood & Zink',
    location: 'Utrecht', year: '2024', cover: img('1677945451878-de79f98149c9', 1600),
    gallery: [img('1768383235703-116d3ca7e2c3', 1600), img('1681049400158-0ff6249ac315', 1600), img('1677945451878-de79f98149c9', 1600)],
    summary: 'Versleten loodwerk rond de schoorsteen vervangen na de gratis dakcheck — binnen een dag.',
    scope: ['Gratis dakcheck', 'Nieuwe loodslabben', 'Schoorsteenvoegwerk'],
    duration: '1 dag', result: 'Alle kritieke aansluitingen weer volledig waterdicht.',
  },
  {
    slug: 'complete-dakrenovatie-nieuwegein', title: 'Complete dakrenovatie', category: 'Dakrenovatie',
    location: 'Nieuwegein', year: '2024', cover: img('1763665814605-a6489a3bf2a0', 1600),
    gallery: [img('1763665814605-a6489a3bf2a0', 1600), img('1763665814538-8ba04597286c', 1600)],
    summary: 'Hellend dak volledig gerenoveerd met nieuw daksysteem en 30-jaar materiaalgarantie.',
    scope: ['Volledige demontage', 'Nieuw daksysteem', 'Nieuwe goten', 'Isolatie'],
    duration: '1 week', result: 'Een dak waar de bewoners 30+ jaar geen omkijken naar hebben.',
  },
  {
    slug: 'gevelrenovatie-woonhuis', title: 'Gevel hersteld & waterdicht', category: 'Gevelrenovatie',
    location: 'Regio Utrecht', year: '2024', cover: img('1637225999442-932102f63053', 1600),
    gallery: [img('1637847522219-ef24dd4445fe', 1600), img('1637225999442-932102f63053', 1600)],
    summary: 'Voegwerk vernieuwd en gevelbekleding hersteld — strak resultaat, vochtprobleem opgelost.',
    scope: ['Nieuw voegwerk', 'Herstel bekleding', 'Waterdichte aansluitingen'],
    duration: '4 dagen', result: 'Een gevel als nieuw die de woning jarenlang beschermt.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectCategories = Array.from(new Set(projects.map((p) => p.category)));

/** Real testimonials from the live site. */
export const testimonials = [
  { quote: 'Ons platte dak van 45m² was volledig versleten. Skyline heeft alles in drie dagen vervangen, inclusief nieuwe isolatie. Sindsdien geen enkel probleem meer — en onze gasrekening is merkbaar lager.', name: 'Familie De Vries', city: 'Amsterdam-Zuid' },
  { quote: 'Dankzij het subsidie-advies van Skyline kregen wij ruim €1.800 ISDE-subsidie terug op onze dakisolatie. Ze hebben zelfs de hele aanvraag voor ons geregeld. Van offerte tot oplevering in twee weken.', name: 'J. Bakker', city: 'Haarlem' },
  { quote: 'Bij de gratis dakcheck bleek ons loodwerk er veel slechter aan toe dan verwacht. Gelukkig konden ze het snel oppakken. Eerlijk advies, nette prijs en het werk was binnen een dag klaar.', name: 'M. Jansen', city: 'Utrecht' },
];

/** Value pillars from the live site. */
export const pillars = [
  { title: 'Resultaat Dat Blijft', body: 'Geen half werk. Onze VCA-gecertificeerde vakmensen leveren een eindresultaat waar u 15+ jaar plezier van heeft — veilig en vakkundig.' },
  { title: 'Gratis Dakcheck', body: 'Weet precies waar u aan toe bent, zonder kosten of verplichtingen. U ontvangt een helder rapport met foto’s en advies.' },
  { title: 'Maximale Subsidie', body: 'Wij regelen uw ISDE-subsidieaanvraag gratis en zorgen dat u geen euro laat liggen.' },
  { title: 'Schriftelijke Garantie', body: 'Alles zwart op wit. Uitgebreide garantie op materiaal én arbeid — uw zekerheid voor de lange termijn.' },
];

/** Warning signals section. */
export const signals = [
  { title: 'Scheuren', img: img('1768753517189-2dc2ae6cd3ba'), body: 'Scheuren in uw dakbedekking laten bij elke regenbui vocht door naar de constructie. Binnen een paar seizoenen leidt dit tot houtrot en duizenden euro’s aan gevolgschade.' },
  { title: 'Lekkage', img: img('1637847522219-ef24dd4445fe'), body: 'Een kleine lekkage groeit ongemerkt uit tot een groot probleem. Vocht trekt in balken en isolatie, schimmel verspreidt zich en uw energierekening loopt op.' },
  { title: 'Slijtage', img: img('1771160014865-22dd9d5431bb'), body: 'Versleten dakbedekking verlaagt uw woningwaarde en maakt uw huis kwetsbaar voor stormschade. Hoe langer u wacht, hoe duurder het herstel.' },
];
