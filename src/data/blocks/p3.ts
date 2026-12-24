import type { GuideBlockData } from './types';

export const P3_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Direct Tallinn–Riga train', value: '€29 online / €32 onboard', note: 'Daily 14:50 → 20:46 (elron.ee, checked 2026-12-22)' },
    { label: 'Tallinn–Vilnius rail', value: '€39.00 connecting', note: 'Transfer at Valga; Riga–Vilnius works noted (elron.ee)' },
    { label: 'Riga–Vilnius rail fare', value: 'From €24.00 (4h 06m)', note: 'LTG Link direct service; verify live schedule during track works' },
    { label: 'Tallinn Airport transit', value: '€2.00 (1-hour ticket)', note: 'Trams T2/T4 & Bus 2 (airport.ee, checked 2026-12-22)' },
    { label: 'Estonia taxi rule', value: 'Unregulated fares', note: 'Confirm fare before departure (airport.ee)' },
    { label: 'Rail Baltica status', value: 'Under development', note: 'No passenger service yet (railbaltica.org)' },
  ],
  map: {
    mode: 'route',
    center: [57.2, 24.8],
    zoom: 6,
    caption: 'Current cross-border rail corridor linking Tallinn, Tartu, Valga, Sigulda, Riga, and Vilnius.',
    points: [
      { name: 'Tallinn (Balti jaam)', lat: 59.4401, lng: 24.7377, order: 1, description: 'Daily 14:50 Elron/Vivi departure to Riga.' },
      { name: 'Tartu', lat: 58.378, lng: 26.729, order: 2, description: 'Estonia university city stop (17:05 southbound).' },
      { name: 'Valga (border town)', lat: 57.777, lng: 26.047, order: 3, description: 'Transfer station on older connecting timetable.' },
      { name: 'Sigulda', lat: 57.1537, lng: 24.8598, order: 4, description: 'Stop in Latvia on the direct Tallinn–Riga line.' },
      { name: 'Riga Central', lat: 56.9465, lng: 24.1206, order: 5, description: '20:46 arrival; 07:30 northbound return.' },
      { name: 'Vilnius Central', lat: 54.6708, lng: 25.2846, order: 6, description: 'Check live Riga–Vilnius works timetable before booking.' },
    ],
  },
  accordion: {
    title: 'Baltics Transport Quick Answers',
    items: [
      {
        heading: 'Why does everyone mention Rail Baltica?',
        body: 'Rail Baltica is a major EU-backed standard-gauge railway under construction to connect Tallinn, Riga, and Vilnius at higher speeds. It is not carrying passengers yet (railbaltica.org, checked 2026-12-22).',
      },
      {
        heading: 'Are Lux Express coaches cheaper or faster than trains?',
        body: 'Coaches offer far more departures per day and run directly between city centers without stopping at rural stations. Lux Express takes roughly 4h 20m–4h 30m for Tallinn–Riga and 4h–4h 30m for Riga–Vilnius, with standard fares around €15–€35 and early advance promos starting near €11.50–€11.90 (book live on luxexpress.eu).',
      },
    ],
  },
};
