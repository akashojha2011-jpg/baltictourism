import type { GuideBlockData } from './types';

export const E34_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Peak summer', value: 'June to August', note: 'Bright northern evenings, island ferries, higher room rates' },
    { label: 'Shoulder sweet spot', value: 'May & September', note: 'Calmer Old Town streets & mild walking temperatures' },
    { label: 'Winter feel', value: 'November to March', note: 'Short daylight, coastal wind, icy stone lanes' },
    { label: 'Museum Monday check', value: 'Vabamu closed Mon–Tue', note: 'Verified vabamu.ee (2026-12-22)' },
    { label: 'Poor-visibility perk', value: 'TV Tower return stamp', note: '€10 evening ticket from 17:00 (teletorn.ee)' },
    { label: 'Tallinn temps (Jan / Jul)', value: '-1°/-6°C | 21–22°/12°C', note: 'Daylight: ~6 hrs winter to ~18 hrs June (WMO normals)' },
  ],
  accordion: {
    title: 'Estonia Season Quick Reference',
    items: [
      {
        heading: 'When do Baltic cruise crowds peak in Tallinn?',
        body: 'Midday windows between late May and early September see the busiest Old Town foot traffic. Walking before 09:30 or after 17:00 keeps the streets far calmer.',
      },
      {
        heading: 'What should I pack for shoulder-season travel?',
        body: 'Pack a windproof shell, light sweater layer, and shoes with rubber grip. Even pleasant daytime forecasts drop fast once evening sea breeze kicks in.',
      },
    ],
  },
};
