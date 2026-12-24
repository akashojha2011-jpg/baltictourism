import type { GuideBlockData } from './types';

export const P10_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Currency', value: 'Euro (€)', note: 'Same across Estonia, Latvia, and Lithuania' },
    { label: 'Tallinn 1-hour transit', value: '€2.00', note: 'Verified airport.ee (2026-12-22)' },
    { label: 'Tallinn–Riga direct train', value: '€29 online / €32 onboard', note: 'Verified elron.ee (2026-12-22)' },
    { label: 'Tallinn museum anchor', value: '€10 to €30', note: 'KGB Cells €10, Vabamu €15, Seaplane €22, Maritime combo €30' },
    { label: 'Riga & Vilnius transit', value: '€1.50 / €1.00–€1.25', note: 'Riga 24h €5; Vilnius single rides beat €7.50 day pass' },
    { label: 'Typical hotel / lunch', value: '€70–€130 / €7–€11', note: 'Mid-range rooms & weekday lunch specials (Tallinn runs highest)' },
  ],
  map: {
    mode: 'pins',
    center: [57.2, 24.5],
    zoom: 6,
    caption: 'Eurozone region covering Estonia, Latvia, and Lithuania.',
    points: [
      { name: 'Tallinn (Estonia)', lat: 59.437, lng: 24.7536, order: 1, description: 'Museum & transit sample fares verified 2026-12-22.' },
      { name: 'Riga (Latvia)', lat: 56.9496, lng: 24.1052, order: 2, description: 'Bus 22 €1.50 pre-bought; mid-range rooms ~€70–€110.' },
      { name: 'Vilnius (Lithuania)', lat: 54.6872, lng: 25.2797, order: 3, description: 'JUDU 30-min €1.00; mid-range rooms ~€70–€110.' },
    ],
  },
  accordion: {
    title: 'Budgeting Basics Across the Baltics',
    items: [
      {
        heading: 'Where does most travel money actually go?',
        body: 'Accommodation swings far more than museum tickets or transit fares. Staying inside the core Old Town in peak summer costs significantly more than staying a 15-minute walk outside the walls.',
      },
      {
        heading: 'Are credit cards accepted everywhere?',
        body: 'Contactless cards handle public transit, museums, hotels, and sit-down dining across the capitals. Keep a small amount of euro cash only for rural markets, small cafés, or optional tipping.',
      },
    ],
  },
};
