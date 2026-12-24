import type { GuideBlockData } from './types';

export const E02_DATA: GuideBlockData = {
  areaTable: {
    title: 'Tallinn Neighborhoods Compared: Where to Sleep',
    caption: 'Nightly euro ranges reflect indicative 2026 mid-range hotel bands per double room. Walking and transit traits come from official Tallinn orientation.',
    rows: [
      {
        area: 'Old Town (Vanalinn)',
        bestFor: 'First-time short stays (1–2 nights)',
        nightlyEur: '€110–€220+',
        atmosphere: 'Medieval stone lanes, viewpoints, lively squares',
        pros: 'Walk to Town Hall Square, Vabamu, and viewpoints in minutes',
        tradeOffs: 'Uneven cobblestones, rolling-bag hassle, bar noise near central streets, higher dining markups',
      },
      {
        area: 'Rotermann Quarter & City Center (Kesklinn)',
        bestFor: 'Easy airport tram access & modern hotels',
        nightlyEur: '€95–€165',
        atmosphere: 'Modern architecture beside historic stone edge',
        pros: 'Flat sidewalks, direct Tram T2/T4 access from TLL, quick walk into Old Town',
        tradeOffs: 'Less historic street charm right outside your window',
      },
      {
        area: 'Kalamaja & Telliskivi',
        bestFor: '2–3+ nights, cafes, calmer evenings',
        nightlyEur: '€85–€140',
        atmosphere: 'Wooden houses, converted brick factory spaces, creative hub',
        pros: 'Flatter walking, close to Balti jaam station & Seaplane Harbour, strong dining value',
        tradeOffs: '10–20 minute walk into upper Old Town / Toompea',
      },
      {
        area: 'Harbor / Sadama (near Old City Harbour)',
        bestFor: 'Early Helsinki ferries or cruise arrivals',
        nightlyEur: '€80–€130',
        atmosphere: 'Practical port zone with Tram T2 link',
        pros: 'Shortest walk to ferry terminals; direct Tram T2 to airport',
        tradeOffs: 'Transient feel and fewer cozy evening streets',
      },
      {
        area: 'Kadriorg',
        bestFor: 'Quiet park mornings & slower stays',
        nightlyEur: '€90–€150',
        atmosphere: 'Leafy historic villas, park lawns, museums',
        pros: 'Calmest atmosphere near the center, great for morning runs',
        tradeOffs: 'Requires a tram/bus ride or longer walk to reach Old Town dinners',
      },
    ],
  },
};
