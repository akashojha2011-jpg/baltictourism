import type { GuideBlockData } from './types';

export const E03_DATA: GuideBlockData = {
  map: {
    mode: 'route',
    center: [59.4375, 24.745],
    zoom: 15,
    caption: 'Approximate self-guided Tallinn Old Town walking route (~3.5 km / 2.2 mi loop, starting at Viru Gate and passing Toompea viewpoints and Fat Margaret).',
    points: [
      { name: 'Viru Gate', lat: 59.4366, lng: 24.7501, order: 1, description: 'Classic eastern stone entrance from Rotermann / tram edge.' },
      { name: 'Town Hall Square (Raekoja plats)', lat: 59.4372, lng: 24.7453, order: 2, description: 'Central medieval square; free outdoor access.' },
      { name: 'Kiek in de Kök / Danish King Garden area', lat: 59.4346, lng: 24.7413, order: 3, description: 'Southern ramparts & fortifications ridge (Vabamu sits nearby).' },
      { name: 'Kohtuotsa & Patkuli Viewpoints', lat: 59.4383, lng: 24.7416, order: 4, description: 'Free panoramic terraces over red roofs and Tallinn Bay.' },
      { name: 'KGB Prison Cells (Pagari 1)', lat: 59.4398, lng: 24.7469, order: 5, description: 'Optional paid interior (€10 standard, vabamu.ee).' },
      { name: 'Fat Margaret (Great Coastal Gate)', lat: 59.4424, lng: 24.7497, order: 6, description: 'Northern gate near harbor and Tram T2.' },
    ],
  },
};
