import type { GuideBlockData } from './types';

export const E22_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (partial — see sources)',
  quickFacts: [
    { label: 'Role in Estonia', value: 'Second city / university hub', note: 'Quieter alternative to Tallinn' },
    { label: 'Direct rail (to Riga)', value: '17:05 → 20:46 daily', note: 'Elron/Vivi Stadler FLIRT (elron.ee, 2026-12-22)' },
    { label: 'Direct rail (from Riga)', value: '07:30 → 11:01 daily', note: 'Continues to Tallinn arriving 13:15 (elron.ee)' },
    { label: 'Tartu–Valmiera rail fare', value: '€9.00 online', note: 'Tartu–Cēsis €11.00; Tartu–Sigulda €13.00 (elron.ee)' },
    { label: 'Domestic Tallinn–Tartu fare', value: '€12.00 to €17.00', note: '~2 hrs to 2h 13m on Elron direct express/regional rail' },
    { label: 'Estonian National Museum', value: '~€15.00 typical', note: 'Open Tue–Sun 10:00–18:00; closed Mondays (erm.ee)' },
  ],
  map: {
    mode: 'pins',
    center: [58.378, 26.73],
    zoom: 13,
    caption: 'Orientation pins across central Tartu including the train station, Town Hall Square, and Toomemägi.',
    points: [
      { name: 'Tartu Town Hall Square (Raekoja plats)', lat: 58.3801, lng: 26.7221, order: 1, description: 'Compact pedestrian square and main cafe spine.' },
      { name: 'Tartu Railway Station', lat: 58.3736, lng: 26.7069, order: 2, description: 'Elron/Vivi stop on the Tallinn–Tartu–Riga line.' },
      { name: 'Toomemägi (Cathedral Hill)', lat: 58.3802, lng: 26.7153, order: 3, description: 'Park paths and historic cathedral ruins.' },
      { name: 'Estonian National Museum (ERM)', lat: 58.3959, lng: 26.7453, order: 4, description: 'Major modern museum northeast of center.' },
    ],
  },
};
