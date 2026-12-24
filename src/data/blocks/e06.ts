import type { GuideBlockData } from './types';

/**
 * Block data for E06 — Tallinn Airport to city center.
 * Checked date: 2026-12-22 from official airport.ee pages and TLT schedule notes.
 */
export const E06_DATA: GuideBlockData = {
  transportTable: {
    title: 'Tallinn Airport (TLL) to the City Center: Options Compared',
    caption: 'Checked 2026-12-22 on airport.ee. TLL sits roughly 4 km (2.5 mi) from the city center and 2.4 km (1.5 mi) from the coach station.',
    rows: [
      {
        mode: 'Tram T2',
        operator: 'TLT (Tallinn public transport)',
        duration: '~15–20 min to center',
        priceEur: '€2.00 (1-hour ticket)',
        frequency: 'Frequent daytime service (check live TLT planner)',
        bookingLabel: 'airport.ee public transport',
        bookingUrl: 'https://airport.ee/en/transport/public-transport/',
        dateChecked: '2026-12-22',
        verified: true,
        notes: 'Route: Airport – Old City Harbour – Kopli. Departs from the public transport center at the northern end of the terminal.',
      },
      {
        mode: 'Tram T4',
        operator: 'TLT (Tallinn public transport)',
        duration: '~15–20 min to center',
        priceEur: '€2.00 (1-hour ticket)',
        frequency: 'Frequent daytime service (check live TLT planner)',
        bookingLabel: 'airport.ee public transport',
        bookingUrl: 'https://airport.ee/en/transport/public-transport/',
        dateChecked: '2026-12-22',
        verified: true,
        notes: 'Route: Airport – Tondi (via central Tallinn). Same €2.00 1-hour QR ticket or contactless bank card tap.',
      },
      {
        mode: 'City Bus 2',
        operator: 'TLT (Tallinn public transport)',
        duration: '~15–20 min to center',
        priceEur: '€2.00 (1-hour ticket)',
        frequency: 'Regular daytime service (check live TLT planner)',
        bookingLabel: 'airport.ee public transport',
        bookingUrl: 'https://airport.ee/en/transport/public-transport/',
        dateChecked: '2026-12-22',
        verified: true,
        notes: 'Departs from Tartu highway outside the car park (short walk from terminal) toward the city center.',
      },
      {
        mode: 'Official Taxi / App Ride (Bolt, Forus Taxi, Uber)',
        operator: 'Forus Takso, Bolt Taxi, Uber',
        duration: '~10–15 min (traffic-dependent)',
        priceEur: '~€8–€15 typical app rate',
        frequency: 'On demand',
        bookingLabel: 'airport.ee taxi',
        bookingUrl: 'https://airport.ee/en/taxi/',
        dateChecked: '2026-12-22',
        verified: true,
        notes: 'Estonian law does not cap taxi rates, so always check the app estimate or fare card first. Non-partner taxis stop only at Kiss&Fly.',
      },
      {
        mode: 'Car-sharing (Bolt Drive / CityBee)',
        operator: 'Bolt Drive, CityBee',
        duration: '~10–15 min (traffic-dependent)',
        priceEur: 'Dynamic app rate (~€8–€15 typical)',
        frequency: 'On demand',
        bookingLabel: 'airport.ee taxi & sharing',
        bookingUrl: 'https://airport.ee/en/taxi/',
        dateChecked: '2026-12-22',
        verified: true,
        notes: 'Designated parking area is the A4 car park.',
      },
    ],
  },
};
