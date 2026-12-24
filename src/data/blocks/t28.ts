import type { GuideBlockData } from './types';

export const T28_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22',
  quickFacts: [
    { label: 'Vilnius temps (Jan / Jul)', value: '-2° / -7°C | 23° / 13°C', note: 'Daylight: ~7.5 hrs winter to ~17 hrs June' },
    { label: 'Curonian Spit trail season', value: 'Apr 17 to Oct 18, 2026', note: 'Nagliai Reserve peak hours 09:30–20:30 (May 16–Sep 15)' },
    { label: 'Best balanced months', value: 'May and September', note: 'Long light + full trail & palace access' },
    { label: 'Palace Mon closures', value: 'Sep 1 to May 31', note: 'Grand Dukes open daily Jun 1–Aug 31' },
    { label: 'Free museum Sunday', value: 'Last Sunday monthly', note: 'Grand Dukes & Gediminas Castle Tower' },
    { label: '2026 key closures', value: 'Jan 1, Apr 5–6, May 1/3, Nov 1, Dec 24–26', note: 'Grand Dukes non-working days' },
  ],
  comparisonTable: {
    title: 'Lithuania Seasons Compared by Hours, Weather & Costs',
    caption: 'Checked 2026-12-22 against valdovurumai.lt, lnm.lt, visitneringa.com, and climate normals.',
    rows: [
      {
        option: 'Summer (June to August)',
        highlights: ['Highs ~21–23°C, ~16–17 hrs daylight', 'Grand Dukes open DAILY (Thu–Sat to 20:00)', 'Nagliai trail open 09:30–20:30'],
        cost: 'Peak lodging (~€85–€165 mid-range)',
        bestFor: 'Curonian Spit, Trakai lakes, flexible Monday museum access',
        skipIf: 'You want quiet beaches or lower coastal room rates',
      },
      {
        option: 'Shoulder (May & Sep to mid-Oct)',
        highlights: ['Oct avg ~10°C / 3°C, ~10.5 hrs light', 'Nagliai trail still open (through Oct 18)', 'Calmer Vilnius Old Town & Trakai'],
        cost: 'Moderate shoulder (~€65–€110 mid-range)',
        bestFor: 'Balanced city + nature itineraries without peak crowds',
        skipIf: 'You want warm Baltic Sea swimming',
      },
      {
        option: 'Winter (Nov to March)',
        highlights: ['Jan avg -2°C / -7°C, ~7.5 hrs daylight', 'Gediminas Tower open daily 10:00–20:00', 'Quiet Baroque streets & cafes'],
        cost: 'Lowest lodging (~€50–€85 mid-range)',
        bestFor: 'Budget Vilnius weekends, indoor museums, festive lights',
        skipIf: 'You want Nagliai Reserve dune trail access (closed mid-Oct to mid-Apr)',
      },
    ],
  },
};
