import type { GuideBlockData } from './types';

/**
 * Verified block data for P5 — Tallinn travel guide (Pillar).
 * Checked date: 2026-12-22. Only facts verified directly from opened official pages
 * carry verified: true. Updated with researched 2026 prices.
 */
export const P5_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Country & currency', value: 'Estonia • Euro (€)', note: 'Cards widely accepted in Tallinn' },
    { label: 'Airport distance', value: '≈4 km (2.5 mi) to center', note: 'Coach station is 2.4 km (1.5 mi) from airport (airport.ee)' },
    { label: 'Airport transit fare', value: '€2.00 (1-hour ticket)', note: 'QR ticket or contactless tap (airport.ee, checked 2026-12-22)' },
    { label: 'Direct train to Riga', value: '€29.00 online / €32.00 onboard', note: 'Daily 14:50 → 20:46 via Tartu (elron.ee, checked 2026-12-22)' },
    { label: 'Rail Baltica status', value: 'Under development', note: 'No passenger service yet (railbaltica.org, checked 2026-12-22)' },
    { label: 'Tallinn Card & day passes', value: '€43 / €63 / €76 online', note: '24h / 48h / 72h (€2 less online); transit passes €5.50 / €9 / €11' },
  ],
  map: {
    mode: 'pins',
    center: [59.437, 24.7536],
    zoom: 12,
    caption: 'Key Tallinn orientation pins: Airport (TLL), Old Town core, Seaplane Harbour, Vabamu, and Tallinn TV Tower.',
    points: [
      { name: 'Tallinn Old Town (Raekoja plats area)', lat: 59.437, lng: 24.7453, order: 1, description: 'Compact medieval core and main sightseeing hub.' },
      { name: 'Lennart Meri Tallinn Airport (TLL)', lat: 59.4133, lng: 24.8328, order: 2, description: 'Served by trams T2 and T4 and city buses (airport.ee).' },
      { name: 'Balti jaam (Main Train Station)', lat: 59.4401, lng: 24.7377, order: 3, description: 'Elron departures including the direct daily train to Tartu and Riga.' },
      { name: 'Seaplane Harbour (Lennusadam)', lat: 59.4517, lng: 24.7385, order: 4, description: 'Estonian Maritime Museum hangar and ships.' },
      { name: 'Vabamu Museum', lat: 59.4337, lng: 24.7393, order: 5, description: 'Museum of Occupations and Freedom at Toompea 8b.' },
      { name: 'Tallinn TV Tower (Teletorn)', lat: 59.4712, lng: 24.8875, order: 6, description: '175 m (574 ft) viewing platform outside the center.' },
    ],
  },
  accordion: {
    title: 'Tallinn Practical Reference',
    items: [
      {
        heading: 'Getting from Tallinn Airport to the Old Town',
        body: 'Trams T2 (via Old City Harbour to Kopli) and T4 (to Tondi) depart from the airport public transport center at the northern end of the terminal. A 1-hour single QR ticket or contactless bank card tap costs €2.00 (airport.ee, checked 2026-12-22).',
      },
      {
        heading: 'Direct train to Tartu and Riga',
        body: 'Elron and Vivi operate one direct daily Stadler FLIRT train: Tallinn (Balti jaam) 14:50 → Tartu 17:05 → Riga 20:46, returning Riga 07:30 → Tartu 11:01 → Tallinn 13:15. Online fixed price is €29.00 Tallinn–Riga (€32.00 onboard), sold up to 14 days ahead (elron.ee, checked 2026-12-22).',
      },
      {
        heading: 'Taxi rules in Estonia',
        body: 'Tallinn Airport notes that taxi rates are not limited by law in Estonia. Use official partners (Forus Takso or Bolt Taxi) or licensed apps (Bolt, Forus Taxi, Uber) and confirm the estimated fare before starting the ride (airport.ee, checked 2026-12-22).',
      },
      {
        heading: 'Entry checks (EES & ETIAS)',
        body: 'The EU Entry/Exit System (EES) became fully operational on April 10, 2026, replacing manual passport stamps with fingerprints and a facial image for non-EU short-stay visitors. ETIAS is not yet in operation, with no applications collected yet; its future fee is set at €20 (home-affairs.ec.europa.eu, checked 2026-12-22).',
      },
    ],
  },
};
