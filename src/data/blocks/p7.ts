import type { GuideBlockData } from './types';

export const P7_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Airport Bus No. 22', value: 'P1 car park (Exits E & C)', note: '€1.81 card-only from driver (riga-airport.com)' },
    { label: '90-min transit ticket', value: '€1.50', note: 'Apps, machine, or Narvesen shop (riga-airport.com)' },
    { label: '24h / 3-day / 5-day pass', value: '€5 / €8 / €10', note: 'Verified on riga-airport.com (2026-12-22)' },
    { label: 'Direct train to Tallinn', value: '07:30 → 13:15 daily', note: 'Stops Cēsis, Valmiera, Tartu (elron.ee)' },
    { label: 'Top museum tickets', value: '€7.00 to €10.00', note: 'Occupation €8, LNMM €7 (€15 combo), Blackheads €10, Art Nouveau €5–€9' },
    { label: 'Riga Airport taxis', value: '~€22–€25 metered', note: 'Authorized pre-paid city vouchers ~€33.50; Bus 22 is €1.50/€1.81' },
  ],
  map: {
    mode: 'pins',
    center: [56.9496, 24.1052],
    zoom: 12,
    caption: 'Orientation pins across Riga: Airport (RIX), Old Town, Central Market/Station, and Art Nouveau quarter.',
    points: [
      { name: 'Riga Old Town (Vecrīga)', lat: 56.9496, lng: 24.1052, order: 1, description: 'Compact medieval core and Bus 22 stop at 11. novembra krastmala.' },
      { name: 'Riga Central Station & Market', lat: 56.9465, lng: 24.1206, order: 2, description: 'Rail hub, coach station, and Central Market hangars.' },
      { name: 'Art Nouveau District (Alberta iela)', lat: 56.9592, lng: 24.1088, order: 3, description: 'Famous ornate early 20th-century facades.' },
      { name: 'Riga International Airport (RIX)', lat: 56.9236, lng: 23.9711, order: 4, description: 'Served by city Bus No. 22 from P1 car park.' },
    ],
  },
  accordion: {
    title: 'Riga Quick Transit Notes',
    items: [
      {
        heading: 'Where do you catch Bus 22 at Riga Airport?',
        body: 'Walk to the P1 car park midway between Arrival exits E and C, following airport signage. Buy tickets at Narvesen (Hall E 1st floor / Check-in Hall 2nd floor), the stop machine, via Rīgas Satiksme/Mobilly apps, or pay €1.81 by bank card only to the driver.',
      },
      {
        heading: 'Can you use the 90-minute ticket across buses and trams?',
        body: 'Yes, time tickets cover municipal public transport modes for 90 minutes (€1.50), 24 hours (€5.00), 3 days (€8.00), or 5 days (€10.00) per riga-airport.com (checked 2026-12-22).',
      },
    ],
  },
};
