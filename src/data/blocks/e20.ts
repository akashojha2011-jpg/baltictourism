import type { GuideBlockData } from './types';

export const E20_DATA: GuideBlockData = {
  transportTable: {
    title: 'Tallinn to Helsinki Ferry: Terminal, Schedules & 2026 Fares',
    caption: 'Checked 2026-12-22 on Port of Tallinn (ts.ee), airport.ee, and published 2026 operator pricing (Tallink, Eckerö Line, Viking Line).',
    rows: [
      {
        mode: 'Fast Passenger Ferries (Terminals A & D)',
        operator: 'Tallink, Eckerö Line, Viking Line',
        duration: '2–2.5 hrs fast shuttle (3.5h+ slower)',
        distanceKm: 80,
        priceEur: '€10–€15 early / €35–€50 std / €30–€60 day-cruise RT',
        frequency: 'Multiple daily crossings',
        bookingLabel: 'Port of Tallinn (ts.ee)',
        bookingUrl: 'https://www.ts.ee/en/passengers/',
        dateChecked: '2026-12-22',
        verified: true,
        notes: 'Vehicles add ~€40–€90+ each way. Mobility assistance requires arriving at least 1 hour before departure.',
      },
      {
        mode: 'Tram T2 (Airport to Old City Harbour)',
        operator: 'TLT (Tallinn public transport)',
        duration: '~15–20 min',
        priceEur: '€2.00 (1-hour ticket)',
        frequency: 'Frequent daytime service',
        bookingLabel: 'airport.ee',
        bookingUrl: 'https://airport.ee/en/transport/public-transport/',
        dateChecked: '2026-12-22',
        verified: true,
        notes: 'Direct link: Airport – Old City Harbour – Kopli.',
      },
    ],
  },
};
