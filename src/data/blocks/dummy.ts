import type { GuideBlockData } from './types';

/**
 * Clearly labeled DUMMY data used ONLY during Gate 1 design/layout preview.
 * Real pages (starting with P5, E01, E06) will use dedicated verified data files
 * with official source URLs and checked dates.
 */
export const DUMMY_BLOCK_DATA: GuideBlockData = {
  quickFactsChecked: 'Dummy preview — not yet verified',
  quickFacts: [
    { label: 'Country', value: 'Baltic region (dummy)', note: 'Replace during research' },
    { label: 'Currency', value: 'Euro (€)', note: 'All three countries use EUR' },
    { label: 'Suggested stay', value: '2–3 days (dummy)', note: 'Depends on pace' },
    { label: 'Best season', value: 'May–Sep (dummy)', note: 'Verify seasonal closures' },
    { label: 'Getting around', value: 'Walkable center + transit', note: 'Dummy placeholder' },
    { label: 'Emergency number', value: '112 (EU standard)', note: 'Placeholder quick fact' },
  ],
  priceTable: {
    title: 'Sample Price Table (Dummy Preview Data)',
    caption: 'Clearly labeled placeholder figures — replace with verified official prices before publishing.',
    rows: [
      {
        item: '[DUMMY] Typical museum admission',
        priceEur: '€10–€15',
        notes: 'Placeholder row demonstrating dated table layout',
        sourceLabel: 'Official source link here',
        dateChecked: 'Not yet verified',
        verified: false,
      },
      {
        item: '[DUMMY] Single city transit ticket',
        priceEur: '€1.50–€2.50',
        notes: 'Placeholder row — confirm contactless rules',
        sourceLabel: 'Official transit operator',
        dateChecked: 'Not yet verified',
        verified: false,
      },
      {
        item: '[DUMMY] Casual weekday lunch',
        priceEur: '€8–€14',
        notes: 'Placeholder row showing range formatting',
        sourceLabel: 'Research note',
        dateChecked: 'Not yet verified',
        verified: false,
      },
    ],
  },
  areaTable: {
    title: 'Area Comparison (Dummy Preview Data)',
    caption: 'Placeholder areas illustrating mobile-responsive comparison layout.',
    rows: [
      {
        area: '[DUMMY] Historic Old Town',
        bestFor: 'First-time short stays',
        nightlyEur: '€90–€180',
        atmosphere: 'Cobblestones, historic walls, busier evenings',
        pros: 'Walk to almost everything',
        tradeOffs: 'Higher noise and higher room prices',
      },
      {
        area: '[DUMMY] Creative / Waterfront District',
        bestFor: 'Repeat visitors & cafes',
        nightlyEur: '€75–€140',
        atmosphere: 'Converted warehouses, local bakeries',
        pros: 'Better food value and calmer nights',
        tradeOffs: '15–25 min walk to central sights',
      },
      {
        area: '[DUMMY] Station / Modern Center',
        bestFor: 'Early trains & buses',
        nightlyEur: '€65–€120',
        atmosphere: 'Practical transit hub',
        pros: 'Easy luggage logistics',
        tradeOffs: 'Less historic street atmosphere',
      },
    ],
  },
  comparisonTable: {
    title: 'Side-by-Side Comparison (Dummy Preview Data)',
    caption: 'Reusable comparison block for cards, passes, or capital-vs-capital decisions.',
    rows: [
      {
        option: '[DUMMY] Option A — Pay per sight',
        highlights: ['No upfront commitment', 'Flexible rainy-day changes', 'Easy half-day pace'],
        cost: '€0 upfront (dummy)',
        bestFor: 'Slow travelers visiting 1–2 paid museums',
        skipIf: 'You plan to pack 4+ paid sights into 24 hours',
      },
      {
        option: '[DUMMY] Option B — City pass',
        highlights: ['Bundled transit placeholder', 'Single QR code entry', 'Set time window'],
        cost: '€45 (dummy)',
        bestFor: 'Fast-paced sightseers maximizing interiors',
        skipIf: 'You mainly want viewpoints, parks, and free walks',
      },
    ],
  },
  transportTable: {
    title: 'Transport Options Compared (Dummy Preview Data)',
    caption: 'Distances shown in km with miles in brackets per project style rules.',
    rows: [
      {
        mode: 'Tram / Train (dummy)',
        operator: 'City operator',
        duration: '20 min (dummy)',
        distanceKm: 5,
        priceEur: '€2.00',
        frequency: 'Every 10–15 min',
        bookingLabel: 'Operator site',
        dateChecked: 'Not yet verified',
        verified: false,
        notes: 'Placeholder row',
      },
      {
        mode: 'Bus (dummy)',
        operator: 'City operator',
        duration: '15–25 min (dummy)',
        distanceKm: 5,
        priceEur: '€2.00',
        frequency: 'Every 15 min',
        bookingLabel: 'Operator site',
        dateChecked: 'Not yet verified',
        verified: false,
        notes: 'Placeholder row',
      },
      {
        mode: 'Taxi / Rideshare (dummy)',
        operator: 'Licensed app/meter',
        duration: '10–18 min (dummy)',
        distanceKm: 5,
        priceEur: '€8–€15',
        frequency: 'On demand',
        dateChecked: 'Not yet verified',
        verified: false,
        notes: 'Verify official pickup zone',
      },
    ],
  },
  trailTable: {
    title: 'Trail & Walk Overview (Dummy Preview Data)',
    caption: 'Placeholder trail rows with km and miles in brackets.',
    rows: [
      {
        name: '[DUMMY] Boardwalk Loop',
        distanceKm: 3.5,
        duration: '1–1.5 hrs',
        difficulty: 'Easy',
        surface: 'Wooden boardwalk',
        transitAccess: 'Regional bus placeholder',
        notes: 'Flat route; verify icy conditions in winter',
      },
      {
        name: '[DUMMY] Forest & Coast Path',
        distanceKm: 9.2,
        duration: '2.5–3.5 hrs',
        difficulty: 'Moderate',
        surface: 'Packed dirt & gravel',
        transitAccess: 'Car recommended',
        notes: 'Dummy trail entry for Gate 1 review',
      },
    ],
  },
  map: {
    mode: 'route',
    center: [57.5, 24.4],
    zoom: 6,
    caption: 'Dummy preview route connecting Tallinn, Riga, and Vilnius using OpenStreetMap tiles.',
    points: [
      { name: 'Tallinn (Estonia)', lat: 59.437, lng: 24.7536, order: 1, description: 'Dummy marker 1 — Northern Baltic capital.' },
      { name: 'Riga (Latvia)', lat: 56.9496, lng: 24.1052, order: 2, description: 'Dummy marker 2 — Central Baltic capital.' },
      { name: 'Vilnius (Lithuania)', lat: 54.6872, lng: 25.2797, order: 3, description: 'Dummy marker 3 — Southern Baltic capital.' },
    ],
  },
  accordion: {
    title: 'Quick Practical Reference (Dummy Preview)',
    items: [
      {
        heading: 'When to go',
        body: '[DUMMY] Placeholder summary covering seasonal daylight, shoulder-season trade-offs, and winter packing reminders.',
      },
      {
        heading: 'Arriving & border rules',
        body: '[DUMMY] Placeholder note for EES / ETIAS verification against official EU sources before publishing.',
      },
      {
        heading: 'Getting around',
        body: '[DUMMY] Placeholder overview comparing intercity coaches, cross-border trains, and rental car rules.',
      },
      {
        heading: 'Money & tipping',
        body: '[DUMMY] Placeholder note covering euro cards-vs-cash norms and realistic daily budgets.',
      },
      {
        heading: 'Safety & independent research',
        body: '[DUMMY] BalticTourism is an independent guide. All practical details are researched from official operators with checked dates.',
      },
    ],
  },
};

import { P1_DATA } from './p1';
import { P2_DATA } from './p2';
import { P3_DATA } from './p3';
import { P4_DATA } from './p4';
import { P5_DATA } from './p5';
import { P6_DATA } from './p6';
import { P7_DATA } from './p7';
import { P8_DATA } from './p8';
import { P9_DATA } from './p9';
import { P10_DATA } from './p10';
import { E01_DATA } from './e01';
import { E02_DATA } from './e02';
import { E03_DATA } from './e03';
import { E04_DATA } from './e04';
import { E05_DATA } from './e05';
import { E06_DATA } from './e06';
import { E19_DATA } from './e19';
import { E20_DATA } from './e20';
import { E22_DATA } from './e22';
import { E34_DATA } from './e34';
import { L01_DATA } from './l01';
import { L02_DATA } from './l02';
import { L03_DATA } from './l03';
import { L04_DATA } from './l04';
import { L05_DATA } from './l05';
import { L14_DATA } from './l14';
import { L15_DATA } from './l15';
import { L16_DATA } from './l16';
import { L28_DATA } from './l28';
import { T01_DATA } from './t01';
import { T02_DATA } from './t02';
import { T03_DATA } from './t03';
import { T04_DATA } from './t04';
import { T05_DATA } from './t05';
import { T14_DATA } from './t14';
import { T15_DATA } from './t15';
import { T16_DATA } from './t16';
import { T28_DATA } from './t28';
import { B01_DATA } from './b01';
import { B02_DATA } from './b02';
import { B03_DATA } from './b03';
import { B04_DATA } from './b04';
import { B05_DATA } from './b05';
import { B06_DATA } from './b06';

export const BLOCK_DATA_MAP: Record<string, GuideBlockData> = {
  dummy: DUMMY_BLOCK_DATA,
  p1: P1_DATA,
  p2: P2_DATA,
  p3: P3_DATA,
  p4: P4_DATA,
  p5: P5_DATA,
  p6: P6_DATA,
  p7: P7_DATA,
  p8: P8_DATA,
  p9: P9_DATA,
  p10: P10_DATA,
  e01: E01_DATA,
  e02: E02_DATA,
  e03: E03_DATA,
  e04: E04_DATA,
  e05: E05_DATA,
  e06: E06_DATA,
  e19: E19_DATA,
  e20: E20_DATA,
  e22: E22_DATA,
  e34: E34_DATA,
  l01: L01_DATA,
  l02: L02_DATA,
  l03: L03_DATA,
  l04: L04_DATA,
  l05: L05_DATA,
  l14: L14_DATA,
  l15: L15_DATA,
  l16: L16_DATA,
  l28: L28_DATA,
  t01: T01_DATA,
  t02: T02_DATA,
  t03: T03_DATA,
  t04: T04_DATA,
  t05: T05_DATA,
  t14: T14_DATA,
  t15: T15_DATA,
  t16: T16_DATA,
  t28: T28_DATA,
  b01: B01_DATA,
  b02: B02_DATA,
  b03: B03_DATA,
  b04: B04_DATA,
  b05: B05_DATA,
  b06: B06_DATA,
};

export function getBlockData(dataKey?: string): GuideBlockData {
  if (dataKey && BLOCK_DATA_MAP[dataKey]) {
    return BLOCK_DATA_MAP[dataKey];
  }
  return DUMMY_BLOCK_DATA;
}

export function formatDistanceKmMi(km: number): string {
  const miles = (km * 0.621371).toFixed(1).replace(/\.0$/, '');
  const kmStr = Number.isInteger(km) ? String(km) : km.toFixed(1).replace(/\.0$/, '');
  return `${kmStr} km (${miles} mi)`;
}
