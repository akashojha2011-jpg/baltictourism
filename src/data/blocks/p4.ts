import type { GuideBlockData } from './types';

export const P4_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Capital', value: 'Tallinn', note: 'Main international airport (TLL) and ferry port' },
    { label: 'Currency', value: 'Euro (€)', note: 'Contactless cards accepted widely' },
    { label: 'Airport transit ticket', value: '€2.00 (1 hour)', note: 'Trams T2/T4 & Bus 2 (airport.ee, checked 2026-12-22)' },
    { label: 'Tallinn–Tartu–Riga rail', value: '€29 online (to Riga)', note: '€9.00 Tartu to Valmiera; daily Stadler FLIRT (elron.ee)' },
    { label: 'Tallinn museum range', value: '€10 to €30 verified', note: 'KGB Cells €10 to Maritime combined €30' },
    { label: 'Islands & regional links', value: 'Tallinn–Tartu €12–€17', note: 'Buses ~€6–€15; Lahemaa easiest by car or tour' },
  ],
  map: {
    mode: 'pins',
    center: [58.7, 25.0],
    zoom: 7,
    caption: 'Key Estonia stops including Tallinn, Tartu, Pärnu, and Saaremaa.',
    points: [
      { name: 'Tallinn', lat: 59.437, lng: 24.7536, order: 1, description: 'Capital, Old Town, museums, airport, and Finland ferries.' },
      { name: 'Tartu', lat: 58.378, lng: 26.729, order: 2, description: 'University city on the direct Tallinn–Riga train line.' },
      { name: 'Pärnu', lat: 58.3859, lng: 24.4971, order: 3, description: 'Summer beach & spa town.' },
      { name: 'Saaremaa (Kuressaare)', lat: 58.2528, lng: 22.4858, order: 4, description: 'Largest Estonian island.' },
    ],
  },
  accordion: {
    title: 'Estonia Practical Reference',
    items: [
      {
        heading: 'How easy is Estonia without a car?',
        body: 'Tallinn and Tartu connect smoothly by Elron rail and Lux Express coaches, and Tallinn Airport sits right on the tram network. Rural parks and islands are doable without a car if you plan around bus and ferry schedules.',
      },
      {
        heading: 'Does Estonia share the same taxi rules everywhere?',
        body: 'Tallinn Airport highlights that Estonian law does not limit taxi rates. Always confirm the fare card or use licensed apps before starting a ride.',
      },
    ],
  },
};
