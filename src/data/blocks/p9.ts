import type { GuideBlockData } from './types';

export const P9_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Single transit (30 / 60 min)', value: '€1.00 / €1.25', note: 'JUDU/m.Ticket app or contactless card (judu.lt)' },
    { label: '1-day / 3-day transit pass', value: '€7.50 / €13.50', note: '24h / 72h from activation (judu.lt, 2026-12-22)' },
    { label: 'Gediminas Castle Tower', value: '€8.00 adult / €4.00 conc.', note: 'Combo w/ Castellan + Arsenal €15 (lnm.lt)' },
    { label: 'Free castle-hill lift', value: 'Yes (reduced mobility)', note: 'Old Arsenal courtyard (lnm.lt, 2026-12-22)' },
    { label: 'Riga–Vilnius rail works', value: 'Shifted times Dec–Jan', note: 'Verify live before booking (elron.ee)' },
    { label: 'Vilnius Airport (VNO)', value: '€1.25 bus / ~€1 train', note: 'Express 3G every 10 min (~20 min); LTG Link train 7–8 min' },
  ],
  map: {
    mode: 'pins',
    center: [54.682, 25.285],
    zoom: 13,
    caption: 'Key orientation points across Vilnius Old Town, Užupis, Gediminas Hill, and the main station.',
    points: [
      { name: 'Gediminas Castle Tower', lat: 54.6868, lng: 25.2907, order: 1, description: '€8 adult; €15 combo ticket; free last Sunday of month (lnm.lt).' },
      { name: 'Cathedral Square & Old Town', lat: 54.6859, lng: 25.2877, order: 2, description: 'Flat starting hub for central walks.' },
      { name: 'Užupis', lat: 54.6806, lng: 25.2974, order: 3, description: 'Bohemian riverside neighborhood across the Vilnia River.' },
      { name: 'Vilnius Central Station', lat: 54.6708, lng: 25.2846, order: 4, description: 'Main rail hub and Trakai departure point.' },
    ],
  },
  accordion: {
    title: 'Vilnius Quick Transit & Entry Notes',
    items: [
      {
        heading: 'How do you pay for buses and trolleybuses in Vilnius?',
        body: 'Buy single or day passes via the JUDU app, m.Ticket app, a JUDU/Vilniečio Card, or tap a contactless bank card onboard (judu.lt, checked 2026-12-22).',
      },
      {
        heading: 'Is Gediminas Hill accessible without climbing cobblestones?',
        body: 'Yes. The National Museum of Lithuania notes that the Gediminas Hill Panoramic Plaza can be reached free of charge using the lift at the foot of Mount Gediminas inside the Old Arsenal courtyard.',
      },
    ],
  },
};
