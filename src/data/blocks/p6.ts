import type { GuideBlockData } from './types';

export const P6_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Capital', value: 'Riga', note: 'Central hub between Estonia and Lithuania' },
    { label: 'Currency', value: 'Euro (€)', note: 'Cards widely used in Riga and towns' },
    { label: 'Riga Airport Bus 22', value: '€1.50 (90 min) / €1.81 driver', note: 'Card-only from driver (riga-airport.com, 2026-12-22)' },
    { label: 'Riga transit passes', value: '€5 / €8 / €10', note: '24h / 3-day / 5-day (riga-airport.com, 2026-12-22)' },
    { label: 'Direct train to Tallinn', value: '€29.00 online / €32.00 onboard', note: 'Daily 07:30 → 13:15 via Sigulda & Tartu (elron.ee)' },
    { label: 'Jūrmala / Sigulda rail', value: '€2.30 / ~€2.80', note: 'One-way from Riga Central; Jūrmala 2026 car pass €5.00/day' },
  ],
  map: {
    mode: 'pins',
    center: [56.95, 24.4],
    zoom: 7,
    caption: 'Key Latvia destinations including Riga, Jūrmala, Sigulda, Cēsis, and Rundāle Palace.',
    points: [
      { name: 'Riga', lat: 56.9496, lng: 24.1052, order: 1, description: 'Capital, Old Town, Art Nouveau quarter, Central Market.' },
      { name: 'Jūrmala', lat: 56.968, lng: 23.7704, order: 2, description: 'Pine-backed sandy beach resort near Riga.' },
      { name: 'Sigulda', lat: 57.1537, lng: 24.8598, order: 3, description: 'Gauja valley castles and wooded trails; stop on Tallinn rail line.' },
      { name: 'Cēsis', lat: 57.3119, lng: 25.2746, order: 4, description: 'Castle ruins & stop on the direct Tallinn–Riga train line.' },
    ],
  },
  accordion: {
    title: 'Latvia Planning Quick Checks',
    items: [
      {
        heading: 'Why does Latvia make such an easy Baltic base?',
        body: 'Riga sits midway between Tallinn and Vilnius, with verified Bus 22 airport transit, direct Elron/Vivi rail northbound, and straightforward access to Sigulda and Jūrmala.',
      },
      {
        heading: 'Is renting a car necessary outside Riga?',
        body: 'No for Jūrmala, Sigulda, or Cēsis, which sit along rail lines. Rent a car mainly if exploring coastal Kurzeme, Cape Kolka, or rural Latgale lakes.',
      },
    ],
  },
};
