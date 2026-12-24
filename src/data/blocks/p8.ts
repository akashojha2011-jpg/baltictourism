import type { GuideBlockData } from './types';

export const P8_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Capital', value: 'Vilnius', note: 'Largest Baroque Old Town in the Baltics' },
    { label: 'Currency', value: 'Euro (€)', note: 'Same euro across all three countries' },
    { label: 'Vilnius single transit', value: '€1.00 (30m) / €1.25 (60m)', note: 'JUDU/m.Ticket apps or contactless card (judu.lt)' },
    { label: 'Vilnius 1-day / 3-day pass', value: '€7.50 / €13.50', note: '24h and 72h passes (judu.lt, 2026-12-22)' },
    { label: 'Gediminas Castle Tower', value: '€8.00 adult / €4.00 conc.', note: 'Free last Sunday of month (lnm.lt, 2026-12-22)' },
    { label: 'Trakai / Smiltynė ferry', value: '€12–€14 / €1.70–€23.20', note: 'Trakai seasonal; ferry round-trip €1.70 foot / €23.20 car' },
  ],
  map: {
    mode: 'pins',
    center: [55.15, 23.6],
    zoom: 7,
    caption: 'Key Lithuania destinations from Vilnius and Trakai west toward Kaunas, Klaipėda, and the Curonian Spit.',
    points: [
      { name: 'Vilnius', lat: 54.6872, lng: 25.2797, order: 1, description: 'Capital, Old Town, Užupis, and Gediminas Castle Tower.' },
      { name: 'Trakai', lat: 54.6522, lng: 24.9334, order: 2, description: 'Island castle town just west of Vilnius.' },
      { name: 'Kaunas', lat: 54.8985, lng: 23.9036, order: 3, description: 'Lithuania’s second city and interwar architecture hub.' },
      { name: 'Klaipėda & Curonian Spit', lat: 55.7033, lng: 21.1443, order: 4, description: 'Port gateway to the UNESCO sand dunes.' },
    ],
  },
  accordion: {
    title: 'Lithuania Practical Quick Checks',
    items: [
      {
        heading: 'Is Lithuania easy to visit without a car?',
        body: 'Vilnius, Trakai, and Kaunas are straightforward by rail and coach. The Curonian Spit is reachable by bus and passenger ferry, though rural national parks like Aukštaitija or Dzūkija are much simpler with a car.',
      },
      {
        heading: 'Are there free museum days in Vilnius?',
        body: 'National Museum of Lithuania sites including Gediminas Castle Tower offer free admission to all visitors on the last Sunday of each month (except temporary exhibitions at the House of Histories, per lnm.lt, checked 2026-12-22).',
      },
    ],
  },
};
