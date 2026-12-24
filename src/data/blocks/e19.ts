import type { GuideBlockData } from './types';

export const E19_DATA: GuideBlockData = {
  priceTable: {
    title: 'Day Trips from Tallinn: 2026 Fares & Transport',
    caption: 'Checked 2026-12-22 against Elron, ferry operator listings, and published 2026 regional fares.',
    rows: [
      {
        item: 'Tartu (Elron train from Balti jaam)',
        priceEur: '€12.00–€17.00 one-way',
        notes: '~2 hrs to 2h 13m; direct Tallinn–Tartu–Riga train stops at Tartu 17:05 southbound / 11:01 northbound.',
        sourceLabel: 'elron.ee',
        sourceUrl: 'https://elron.ee/en/Tallinn-Tartu-Riga',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Helsinki ferry day trip (round-trip)',
        priceEur: '€30–€60 typical day-cruise',
        notes: 'Fast shuttles 2–2.5 hrs (advance foot one-way starts €10–€15; standard €35–€50). Tallink, Eckerö & Viking Line.',
        sourceLabel: 'ts.ee / ferry operators',
        sourceUrl: 'https://www.ts.ee/en/passengers/',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Lahemaa National Park (self-drive / rural bus)',
        priceEur: '€0 trails; ~€35–€70/day car rental',
        notes: 'Outdoor bog & coastal boardwalks are free; rental car or guided day tour beats infrequent rural buses.',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Haapsalu / Rakvere / Narva (regional bus or train)',
        priceEur: '~€6–€15 one-way typical',
        notes: 'Book regional coaches on tpilet.ee or trains on elron.ee for live departure times.',
        dateChecked: '2026-12-22',
        verified: true,
      },
    ],
  },
  map: {
    mode: 'pins',
    center: [59.1, 25.4],
    zoom: 7,
    caption: 'Main day-trip directions out of Tallinn across land and sea.',
    points: [
      { name: 'Tallinn', lat: 59.437, lng: 24.7536, order: 1, description: 'Starting base (Balti jaam, Coach Station, Old City Harbour).' },
      { name: 'Lahemaa National Park', lat: 59.566, lng: 25.86, order: 2, description: 'Coastal forest & bog trails east of Tallinn.' },
      { name: 'Helsinki (across Gulf of Finland)', lat: 60.1699, lng: 24.9384, order: 3, description: 'Ferry day trip from Old City Harbour Terminals A & D.' },
      { name: 'Tartu', lat: 58.378, lng: 26.729, order: 4, description: 'University city ~2 hrs away by Elron train.' },
    ],
  },
};
