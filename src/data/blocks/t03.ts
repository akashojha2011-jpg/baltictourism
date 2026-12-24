import type { GuideBlockData } from './types';

export const T03_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22',
  quickFacts: [
    { label: 'Core distance', value: '3.4 km (2.1 mi)', note: 'Linear south-to-north route without backtracking' },
    { label: 'Walking pace', value: '2.5 to 3.5 hours', note: 'Add 2+ hrs for Grand Dukes or Gediminas interior' },
    { label: 'Start point', value: 'Gate of Dawn', note: 'Close to rail & bus stations' },
    { label: 'End point', value: 'Gediminas Hill', note: 'Free lift inside Old Arsenal courtyard' },
    { label: 'Return transit', value: '€1.00 (30 min)', note: 'JUDU bus/trolleybus back to start' },
    { label: 'Surface note', value: 'Cobbles & slight uphill', note: 'Steepest climb is Gediminas Hill' },
  ],
  map: {
    mode: 'route',
    center: [54.681, 25.2895],
    zoom: 14,
    caption: 'South-to-north self-guided walk through Vilnius Old Town starting at the Gate of Dawn and finishing at Gediminas Castle Hill.',
    points: [
      { name: '1. Gate of Dawn (Aušros Vartai)', lat: 54.6744, lng: 25.2895, order: 1, description: 'Last remaining medieval city gate.' },
      { name: '2. Town Hall Square (Rotušės a.)', lat: 54.6783, lng: 25.2869, order: 2, description: 'Open civic plaza lined with cafes.' },
      { name: '3. Stiklo / Former Jewish Quarter', lat: 54.6798, lng: 25.2856, order: 3, description: 'Quiet narrow lanes & craft shops.' },
      { name: '4. Vilnius University & Pilies St', lat: 54.6828, lng: 25.2877, order: 4, description: 'Historic main spine leading north.' },
      { name: '5. Užupis detour (across Vilnia)', lat: 54.6806, lng: 25.2926, order: 5, description: 'Optional 30-min arts district loop.' },
      { name: '6. Cathedral Square & Grand Dukes', lat: 54.6858, lng: 25.2882, order: 6, description: 'Grand Dukes €16.00 (closed Mon Sep–May).' },
      { name: '7. Gediminas Castle Tower', lat: 54.6868, lng: 25.2907, order: 7, description: '€8.00; daily 10:00–20:00; 360° viewpoint.' },
    ],
  },
};
