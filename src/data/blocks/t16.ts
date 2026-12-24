import type { GuideBlockData } from './types';

export const T16_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22',
  quickFacts: [
    { label: 'Main hub villages', value: 'Juodkrantė, Pervalka, Nida', note: 'Linked by single Smiltynė–Nida spine road' },
    { label: 'Smiltynė ferry (RT)', value: '€1.70 foot / €23.20 car', note: 'Car includes driver + passengers; bikes free' },
    { label: 'Alksnynė car toll', value: '€50 summer / €10 off-peak', note: 'Jun 20–Aug 20 peak; EVs free off-peak only' },
    { label: 'Nagliai trail (2026)', value: '€5.00 adult (card only)', note: 'Open Apr 17–Oct 18; cutoff 1 hr early' },
    { label: 'Wheelchair note', value: 'Partial on Parnidis', note: 'Flat start up to stairs; no lift adaptation' },
    { label: 'Recommended stay', value: '1 to 2 nights', note: 'Too far for comfortable Vilnius day trip' },
  ],
  map: {
    mode: 'route',
    center: [55.47, 21.07],
    zoom: 9,
    caption: 'Key points running south along the Lithuanian Curonian Spit from Klaipėda ferry terminals down to Nida and Parnidis Dune.',
    points: [
      { name: 'Smiltynė (ferry arrival)', lat: 55.702, lng: 21.116, order: 1, description: 'Round-trip €1.70 foot / €23.20 car; Alksnynė post lies south.' },
      { name: 'Juodkrantė', lat: 55.542, lng: 21.12, order: 2, description: 'Quiet lagoon village between ferry & dunes.' },
      { name: 'Nagliai Nature Reserve (32 km)', lat: 55.469, lng: 21.087, order: 3, description: 'Dead/Gray Dunes trail (~1.1 km; €5.00 card only Apr–Oct).' },
      { name: 'Nida & Urbas Hill (Taikos 39)', lat: 55.3086, lng: 21.0053, order: 4, description: 'Main village; Urbas Hill ~1 km loop.' },
      { name: 'Parnidis Dune & Sundial', lat: 55.2938, lng: 20.9912, order: 5, description: '1.1 km wooden stairs trail; no bikes allowed.' },
    ],
  },
  trailTable: {
    title: 'Curonian Spit Educational Trails (2026)',
    caption: 'Checked 2026-12-22 on visitneringa.com. Distances shown in km with miles in brackets.',
    rows: [
      {
        name: 'Nagliai Nature Reserve Cognitive Trail',
        distanceKm: 1.1,
        duration: '45–60 min',
        difficulty: 'Moderate',
        surface: 'Half gravel/boardwalk, half loose sand',
        transitAccess: '32 km (19.9 mi) marker, Smiltynė–Nida road',
        notes: '2026 season Apr 17–Oct 18; €5.00 adult / €2.00 disc (card only; 1 hr cutoff)',
      },
      {
        name: 'Parnidis Dune Educational Trail',
        distanceKm: 1.1,
        duration: '45–60 min',
        difficulty: 'Easy',
        surface: 'Wooden path, stairs & 4 decks',
        transitAccess: 'South Nida (starts at Neringa Sports School)',
        notes: 'No bicycles allowed; wheelchairs can use start to stairs only',
      },
      {
        name: 'Urbas Hill Educational Trail',
        distanceKm: 1.0,
        duration: '30–45 min',
        difficulty: 'Easy',
        surface: 'Forest path & wooden balance decks',
        transitAccess: 'Nida (Taikos St. 39 parking lot)',
        notes: 'Barefoot summer path; wooden sections slippery when wet or snowy',
      },
    ],
  },
};
