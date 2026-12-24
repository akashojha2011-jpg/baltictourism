import type { GuideBlockData } from './types';

export const P2_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Short trip (4–5 days)', value: '2 capitals max', note: 'Pair Tallinn + Riga or Riga + Vilnius' },
    { label: 'Classic week (7 days)', value: '3 capitals', note: 'Fast pace; minimal day trips' },
    { label: 'Balanced trip (10 days)', value: '3 capitals + day trips', note: 'Room for Trakai, Sigulda, or Tartu' },
    { label: 'Two weeks (14 days)', value: 'Cities + coast/islands', note: 'Best if renting a car for parks & dunes' },
    { label: 'Road distance', value: '≈600 km (373 mi) total', note: 'Tallinn to Vilnius via Riga (approx. highway corridor)' },
    { label: 'Rail Baltica status', value: 'No passenger service', note: 'Checked railbaltica.org 2026-12-22' },
  ],
  map: {
    mode: 'route',
    center: [57.0, 24.4],
    zoom: 6,
    caption: 'Core north-to-south corridor for 7-to-14-day Baltic itineraries.',
    points: [
      { name: 'Tallinn', lat: 59.437, lng: 24.7536, order: 1, description: 'Recommended 2 nights on 7-to-10-day trips.' },
      { name: 'Riga', lat: 56.9496, lng: 24.1052, order: 2, description: 'Recommended 2 nights on 7-to-10-day trips.' },
      { name: 'Vilnius', lat: 54.6872, lng: 25.2797, order: 3, description: 'Recommended 2 nights, plus day trip option to Trakai.' },
    ],
  },
  accordion: {
    title: 'Choosing the Right Itinerary Length',
    items: [
      {
        heading: 'Can you see all three capitals in 5 days?',
        body: 'Technically yes, though you lose most of two afternoons to transit and unpack three times. Two capitals give you far more calm walking time and better evenings.',
      },
      {
        heading: 'Do I need a car for a 7-day itinerary?',
        body: 'No. For Tallinn, Riga, and Vilnius, a rental car adds cross-border drop fees and city parking headaches with little benefit. Public transit handles the capitals easily.',
      },
    ],
  },
};
