import type { GuideBlockData } from './types';

export const B06_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (2026 seasonal hours, climate normals & indicative lodging ranges)',
  quickFacts: [
    { label: 'Best overall window', value: 'May and September', note: 'Open trails, long light & calmer Old Towns' },
    { label: 'Peak beach & daylight', value: 'June to August', note: '16–18h daylight; highs 19–23°C' },
    { label: 'Foliage sweet spot', value: 'Late Sep to mid-Oct', note: 'Nagliai open to Oct 18; Oct highs 9–10°C' },
    { label: 'Winter climate & light', value: '-2°C to 0°C highs (Jan)', note: 'Lows -5° to -7°C; ~6–8h daylight' },
    { label: 'Winter holiday closures', value: 'Dec 24–26 & Jan 1', note: 'Tallinn museums, Rundāle & Grand Dukes' },
    { label: 'Winter rail note', value: 'Dec–Jan works active', note: 'Riga–Vilnius schedule shifts (elron.ee)' },
  ],
  comparisonTable: {
    title: 'Choosing When to Visit All Three Baltic States Together',
    caption: 'Grounded in 2026 seasonal schedules, monthly climate normals, and indicative lodging ranges across Estonia, Latvia, and Lithuania.',
    rows: [
      {
        option: 'Summer (June to August)',
        highlights: ['Highs 19–23°C, lows 10–14°C; 16–18h daylight', 'Grand Dukes open DAILY (no Mon closure)', 'Rundāle garden open until 19:00 (20:00 wknds) & Nagliai 09:30–20:30'],
        cost: 'Peak rates (mid-range hotels ~€90–€150+/night)',
        bestFor: 'Full regional loop including beaches, dunes, and Monday travel',
        skipIf: 'You prefer quiet Old Towns or lowest hotel pricing',
      },
      {
        option: 'Shoulder (May & Sep to mid-Oct)',
        highlights: ['Oct avg 9–10°C highs, 3–4°C lows; ~10–10.5h daylight', 'Nagliai open through Oct 18, 2026; Rundāle garden Apr–Oct', 'Lower crowds across all three capitals'],
        cost: 'Moderate rates (mid-range hotels ~€70–€115/night)',
        bestFor: 'First-time Tallinn–Riga–Vilnius route with balanced pacing',
        skipIf: 'You specifically want warm-water Baltic swimming',
      },
      {
        option: 'Winter (November to March)',
        highlights: ['Jan avg -2° to 0°C highs, -5° to -7°C lows; 6–8h daylight', 'Rundāle French garden is FREE & Christmas markets run', 'Gediminas Tower open daily 10:00–20:00'],
        cost: 'Lowest rates (mid-range hotels ~€55–€95/night)',
        bestFor: 'Short budget museum & city-break trips',
        skipIf: 'You want Nagliai dunes, river ferries, or long outdoor daylight',
      },
    ],
  },
};
