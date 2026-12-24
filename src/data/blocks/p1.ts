import type { GuideBlockData } from './types';

/**
 * Verified block data for P1 — Baltics overview pillar.
 * Checked date: 2026-12-22. Researched against official operators and EU Commission pages.
 */
export const P1_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Countries', value: 'Estonia, Latvia, Lithuania', note: 'All three are EU & Schengen members' },
    { label: 'Currency', value: 'Euro (€)', note: 'Same currency across all three countries' },
    { label: 'Suggested first trip', value: '7 to 10 days', note: 'Minimum 4–5 days for two capitals' },
    { label: 'Cross-border train', value: 'Tallinn–Riga €29 online', note: 'Direct Elron/Vivi train (elron.ee, checked 2026-12-22)' },
    { label: 'Rail Baltica status', value: 'Under development', note: 'No passenger service yet (railbaltica.org)' },
    { label: 'EES & ETIAS status', value: 'EES live / ETIAS inactive', note: 'EES operational Apr 10, 2026; ETIAS €20 fee set (home-affairs.ec.europa.eu)' },
  ],
  map: {
    mode: 'route',
    center: [57.2, 24.5],
    zoom: 6,
    caption: 'Classic north-to-south Baltic route connecting Tallinn (Estonia), Riga (Latvia), and Vilnius (Lithuania).',
    points: [
      { name: 'Tallinn (Estonia)', lat: 59.437, lng: 24.7536, order: 1, description: 'Northern capital, medieval Old Town, ferry links to Finland.' },
      { name: 'Tartu (Estonia)', lat: 58.378, lng: 26.729, order: 2, description: 'Stop on the direct Elron/Vivi Tallinn–Riga rail line.' },
      { name: 'Riga (Latvia)', lat: 56.9496, lng: 24.1052, order: 3, description: 'Geographic midpoint between Estonia and Lithuania.' },
      { name: 'Vilnius (Lithuania)', lat: 54.6872, lng: 25.2797, order: 4, description: 'Southern capital, Baroque Old Town, gateway to Trakai.' },
    ],
  },
  accordion: {
    title: 'First-Timer Baltics Checklist',
    items: [
      {
        heading: 'Do I need three separate currencies or visas?',
        body: 'No. Estonia, Latvia, and Lithuania all use the euro (€) and belong to the Schengen Area (90 days in any 180-day period combined). The EU Entry/Exit System (EES) became fully operational on April 10, 2026, replacing manual passport stamps with biometric checks for non-EU visitors. ETIAS is not yet in operation, though its future fee is set at €20 (home-affairs.ec.europa.eu).',
      },
      {
        heading: 'Which direction works better: north to south or south to north?',
        body: 'Both directions are easy. Tallinn to Riga to Vilnius starts with the most compact capital and ends with the largest Old Town, and matches the afternoon Elron/Vivi direct train departing Tallinn at 14:50.',
      },
      {
        heading: 'Are intercity trains or buses better?',
        body: 'Direct trains exist between Tallinn and Riga (€29 online on elron.ee) with comfortable seating and outlets, though only once daily. Buses run far more often, while Rail Baltica still has no passenger service yet.',
      },
    ],
  },
};
