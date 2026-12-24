export const SITE = {
  name: 'BalticTourism',
  tagline: 'Independent practical guides for Estonia, Latvia & Lithuania',
  url: (import.meta.env.SITE_URL as string | undefined) || 'https://baltictourism.example',
  locale: 'en_US',
  contactEmail: 'hello@baltictourism.example',
  disclaimerShort:
    'BalticTourism is an independent travel guide, not an official tourist board.',
  disclaimerLong:
    'BalticTourism is an independent travel planning guide covering Estonia, Latvia, and Lithuania. It is not affiliated with, endorsed by, or operated by any official national or city tourism board. All routes, costs, and transport details are researched from official operators and public sources, with dates checked recorded alongside tables.',
  researchNotice:
    'Details on this site are researched from official transport operators, museums, parks, and government sources — never presented as invented first-hand reviews.',
} as const;

export const STATIC_PAGES = [
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Privacy Policy', href: '/privacy/' },
  { label: 'Affiliate Disclosure', href: '/affiliate-disclosure/' },
  { label: 'Search', href: '/search/' },
] as const;

export const COUNTRY_META = {
  Estonia: {
    name: 'Estonia',
    pillarId: 'P4',
    url: '/estonia/',
    capital: 'Tallinn',
    capitalUrl: '/estonia/tallinn/',
    color: '#005a7a',
    tagline: 'Medieval walls, digital-age cafes, pine islands, and quiet bogs.',
    highlights: ['Tallinn', 'Tartu', 'Pärnu', 'Saaremaa', 'Lahemaa'],
    photoTerm: 'Tallinn old town rooftops Estonia',
  },
  Latvia: {
    name: 'Latvia',
    pillarId: 'P6',
    url: '/latvia/',
    capital: 'Riga',
    capitalUrl: '/latvia/riga/',
    color: '#0d3f54',
    tagline: 'Art Nouveau boulevards, river valleys, wide beaches, and wooden resort towns.',
    highlights: ['Riga', 'Sigulda', 'Jūrmala', 'Cēsis', 'Kuldīga'],
    photoTerm: 'Riga old town skyline Latvia',
  },
  Lithuania: {
    name: 'Lithuania',
    pillarId: 'P8',
    url: '/lithuania/',
    capital: 'Vilnius',
    capitalUrl: '/lithuania/vilnius/',
    color: '#1e4a52',
    tagline: 'Baroque lanes, island castles, modernist Kaunas, and Baltic Sea sand dunes.',
    highlights: ['Vilnius', 'Trakai', 'Kaunas', 'Klaipėda', 'Curonian Spit'],
    photoTerm: 'Vilnius old town architecture Lithuania',
  },
} as const;

export const MEGA_MENU_TABS = [
  {
    key: 'featured',
    label: 'Start Here',
    columns: [
      [
        { id: 'P1', label: 'Baltics Overview' },
        { id: 'P2', label: 'Itineraries (4–14 Days)' },
        { id: 'P3', label: 'Transport & Getting Around' },
        { id: 'P10', label: 'Trip Costs & Budgets' },
      ],
      [
        { id: 'B01', label: '7-Day Baltics Route' },
        { id: 'B02', label: '10-Day Baltics Route' },
        { id: 'B03', label: 'Tallinn to Riga' },
        { id: 'B04', label: 'Riga to Vilnius' },
      ],
      [
        { id: 'B05', label: 'Visas, EES & ETIAS' },
        { id: 'B06', label: 'Best Time to Visit' },
        { id: 'P5', label: 'Tallinn Guide' },
        { id: 'P7', label: 'Riga Guide' },
      ],
    ],
    card: {
      title: 'Not Sure Where to Start?',
      text: 'Compare the three Baltic capitals, route lengths, and transport options before booking.',
      ctaLabel: 'Open Trip Overview',
      targetId: 'P1',
      photoTerm: 'Tallinn Riga Vilnius old town',
    },
  },
  {
    key: 'estonia',
    label: 'Estonia',
    columns: [
      [
        { id: 'P4', label: 'Estonia Travel Guide' },
        { id: 'P5', label: 'Tallinn Guide' },
        { id: 'E01', label: 'Things to Do in Tallinn' },
        { id: 'E02', label: 'Where to Stay in Tallinn' },
      ],
      [
        { id: 'E03', label: 'Tallinn Old Town Walk' },
        { id: 'E04', label: 'One Day in Tallinn' },
        { id: 'E05', label: '2–3 Days in Tallinn' },
        { id: 'E06', label: 'Tallinn Airport to City' },
      ],
      [
        { id: 'E19', label: 'Day Trips from Tallinn' },
        { id: 'E20', label: 'Tallinn to Helsinki Ferry' },
        { id: 'E22', label: 'Tartu Guide' },
        { id: 'E34', label: 'Best Time for Estonia' },
      ],
    ],
    card: {
      title: 'Explore Estonia',
      text: 'Compact Old Town, ferry links to Finland, university energy in Tartu, and bog trails.',
      ctaLabel: 'Estonia Guide',
      targetId: 'P4',
      photoTerm: 'Estonia city Tallinn',
    },
  },
  {
    key: 'latvia',
    label: 'Latvia',
    columns: [
      [
        { id: 'P6', label: 'Latvia Travel Guide' },
        { id: 'P7', label: 'Riga Guide' },
        { id: 'L01', label: 'Things to Do in Riga' },
        { id: 'L02', label: 'Where to Stay in Riga' },
      ],
      [
        { id: 'L03', label: 'Riga Old Town Walk' },
        { id: 'L04', label: '1–3 Days in Riga' },
        { id: 'L05', label: 'Riga Airport to City' },
        { id: 'L14', label: 'Day Trips from Riga' },
      ],
      [
        { id: 'L15', label: 'Riga to Sigulda' },
        { id: 'L16', label: 'Riga to Jūrmala' },
        { id: 'L28', label: 'Best Time for Latvia' },
      ],
    ],
    card: {
      title: 'Explore Latvia',
      text: 'Riga sits right at the geographic heart of the Baltics with quick rail trips to castles and coast.',
      ctaLabel: 'Latvia Guide',
      targetId: 'P6',
      photoTerm: 'Riga city Latvia',
    },
  },
  {
    key: 'lithuania',
    label: 'Lithuania',
    columns: [
      [
        { id: 'P8', label: 'Lithuania Travel Guide' },
        { id: 'P9', label: 'Vilnius Guide' },
        { id: 'T01', label: 'Things to Do in Vilnius' },
        { id: 'T02', label: 'Where to Stay in Vilnius' },
      ],
      [
        { id: 'T03', label: 'Vilnius Old Town Walk' },
        { id: 'T04', label: '1–3 Days in Vilnius' },
        { id: 'T05', label: 'Vilnius Airport to City' },
        { id: 'T14', label: 'Day Trips from Vilnius' },
      ],
      [
        { id: 'T15', label: 'Vilnius to Trakai' },
        { id: 'T16', label: 'Curonian Spit Guide' },
        { id: 'T28', label: 'Best Time for Lithuania' },
      ],
    ],
    card: {
      title: 'Explore Lithuania',
      text: 'Baroque streets, lake castles, and the shifting dunes of the Curonian Spit.',
      ctaLabel: 'Lithuania Guide',
      targetId: 'P8',
      photoTerm: 'Vilnius city Lithuania',
    },
  },
] as const;

export const FEATURED_CITIES = [
  { name: 'Tallinn', country: 'Estonia', id: 'P5', url: '/estonia/tallinn/', summary: 'Medieval Old Town walls, viewpoints, and Baltic ferries.', photoTerm: 'Tallinn old town street' },
  { name: 'Riga', country: 'Latvia', id: 'P7', url: '/latvia/riga/', summary: 'Hanseatic center, Art Nouveau quarter, and Central Market.', photoTerm: 'Riga old town street' },
  { name: 'Vilnius', country: 'Lithuania', id: 'P9', url: '/lithuania/vilnius/', summary: 'Baroque lanes, hill views, and walkable neighborhoods.', photoTerm: 'Vilnius old town street' },
  { name: 'Tartu', country: 'Estonia', id: 'E22', url: '/estonia/tartu/', summary: 'Estonia’s university city and calmer cultural stop.', photoTerm: 'Tartu city Estonia' },
  { name: 'Sigulda', country: 'Latvia', id: 'L15', url: '/latvia/sigulda/from-riga/', summary: 'Gauja valley castles and wooded trails an hour from Riga.', photoTerm: 'Sigulda castle valley Latvia' },
  { name: 'Jūrmala', country: 'Latvia', id: 'L16', url: '/latvia/jurmala/from-riga/', summary: 'Pine-backed sandy beach and historic wooden villas.', photoTerm: 'Jurmala beach wooden villas' },
  { name: 'Trakai', country: 'Lithuania', id: 'T15', url: '/lithuania/trakai/from-vilnius/', summary: 'Red-brick island castle set across Lake Galvė.', photoTerm: 'Trakai castle Lithuania' },
  { name: 'Curonian Spit', country: 'Lithuania', id: 'T16', url: '/lithuania/curonian-spit/', summary: 'UNESCO sand dunes, pine forests, and coastal villages.', photoTerm: 'Curonian Spit dunes Lithuania' },
] as const;
