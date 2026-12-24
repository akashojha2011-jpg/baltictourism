import type { GuideBlockData } from './types';

export const T02_DATA: GuideBlockData = {
  areaTable: {
    title: 'Vilnius Neighborhoods Compared: Where to Stay',
    caption: 'Typical mid-range euro nightly bands (2026 market estimates; higher in July–Aug and December markets, lower in Jan–Feb).',
    rows: [
      {
        area: 'Senamiestis (Old Town)',
        bestFor: 'First-time 1 to 2 night stays',
        nightlyEur: '€85–€165',
        atmosphere: 'Baroque church spires, courtyards, cobbled lanes',
        pros: 'Walk to Cathedral Square, Grand Dukes, Gate of Dawn, and cafes',
        tradeOffs: 'Higher room prices; weekend evening noise around Pilies & Vokiečių',
      },
      {
        area: 'Užupis',
        bestFor: 'Couples, creatives, calmer mornings',
        nightlyEur: '€80–€140',
        atmosphere: 'Leafy riverside lanes, galleries, small bakeries',
        pros: 'Distinct village-like feel just a footbridge from Old Town',
        tradeOffs: 'Fewer traditional large hotels; longer walk to train/bus stations',
      },
      {
        area: 'Naujamiestis (New Town)',
        bestFor: '2–3+ nights, value seekers, early trains',
        nightlyEur: '€65–€110',
        atmosphere: 'Broad everyday avenues, modern cafes, brick conversions',
        pros: 'Flatter sidewalks for luggage; easy access to MO Museum & Rail Station',
        tradeOffs: 'Less picturesque right outside hotel door than Old Town',
      },
      {
        area: 'Šnipiškės (Right Bank / Business)',
        bestFor: 'Modern hotels & car travelers',
        nightlyEur: '€75–€125',
        atmosphere: 'Glass high-rises mixed with wooden backstreets',
        pros: 'Contemporary spacious rooms, easier parking & river bridges',
        tradeOffs: '15–20 min walk across Neris river to main historic core',
      },
      {
        area: 'Stotis (Station District)',
        bestFor: 'Early trains to Trakai/Riga/Kaunas',
        nightlyEur: '€50–€90',
        atmosphere: 'Transit hub, Halle Market, late-night bars',
        pros: 'Fastest luggage drop for rail & coach travelers',
        tradeOffs: 'Uneven block feel after dark; choose main streets carefully',
      },
    ],
  },
};
