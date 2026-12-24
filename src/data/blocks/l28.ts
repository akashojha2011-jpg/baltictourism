import type { GuideBlockData } from './types';

export const L28_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22',
  quickFacts: [
    { label: 'Riga temps (Jan / Jul)', value: '0° / -5°C | 22° / 13°C', note: 'Daylight: ~7 hrs winter to ~18 hrs June' },
    { label: 'Warmest beach window', value: 'Jun to Aug', note: 'Jūrmala summer river ferries operate seasonally' },
    { label: 'Best shoulder months', value: 'May and Sep to Oct', note: 'Lower crowds & Rundāle garden still open' },
    { label: 'Golden foliage peak', value: 'Late Sep to Oct', note: 'Classic Sigulda & Gauja valley window' },
    { label: 'Key holiday closures', value: 'Dec 24–25, Jan 1', note: 'Rundāle opens 13:00 on Jun 24' },
    { label: '2026 Jūrmala car pass', value: '€5.00 / day', note: 'Applies year-round (EVs exempt)' },
  ],
  comparisonTable: {
    title: 'Latvia Seasons Compared for First-Time Visitors',
    caption: 'Grounded in 2026 seasonal schedules (Rundāle Palace, Jūrmala ferries, Elron rail) and climate normals.',
    rows: [
      {
        option: 'Summer (June to August)',
        highlights: ['Highs ~19–22°C, ~17–18 hrs daylight', 'Rundāle garden open until 19:00 (20:00 weekends)', 'Jūrmala river ferries running'],
        cost: 'Highest hotel season (~€90–€170 mid-range)',
        bestFor: 'Beaches, outdoor dining, long evenings, full ferry/trail access',
        skipIf: 'You dislike busy Vecrīga tour groups or higher room rates',
      },
      {
        option: 'Spring & Early Autumn (May, Sep–Oct)',
        highlights: ['Oct avg ~10°C / 4°C, ~10.5 hrs light', 'Rundāle Palace open 10:00–18:00', 'Foliage across Gauja Valley (Oct)'],
        cost: 'Moderate shoulder (~€70–€110 mid-range)',
        bestFor: 'Sightseeing, photography, Sigulda hikes, value city breaks',
        skipIf: 'You specifically want warm-weather swimming in Jūrmala',
      },
      {
        option: 'Winter (November to March)',
        highlights: ['Jan avg 0°C / -5°C, ~7 hrs daylight', 'Rundāle French garden is free', 'Calmest Old Town lanes & festive lights'],
        cost: 'Lowest lodging season (~€50–€85 mid-range)',
        bestFor: 'Budget city trips, museums, quiet coastal walks',
        skipIf: 'You want long daylight, boat trips, or snow-free forest trails',
      },
    ],
  },
};
