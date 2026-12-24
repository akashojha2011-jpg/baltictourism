import type { GuideBlockData } from './types';

export const L03_DATA: GuideBlockData = {
  map: {
    mode: 'route',
    center: [56.9495, 24.107],
    zoom: 15,
    caption: 'Approximate self-guided Vecrīga loop (~3 km / 1.9 mi) from Town Hall Square / House of the Blackheads north past Dome Square, Swedish Gate, and Freedom Monument.',
    points: [
      { name: 'House of the Blackheads (Town Hall Square)', lat: 56.9473, lng: 24.1066, order: 1, description: 'Classic Vecrīga starting point.' },
      { name: 'St. Peter Church & medieval lanes', lat: 56.9476, lng: 24.1093, order: 2, description: 'Tall church spire anchoring Old Town skyline.' },
      { name: 'Dome Square (Doma laukums)', lat: 56.9496, lng: 24.1052, order: 3, description: 'Broad historic plaza and cathedral frontage.' },
      { name: 'Three Brothers & Swedish Gate', lat: 56.9504, lng: 24.1041, order: 4, description: 'Historic merchant houses and preserved wall passage.' },
      { name: 'Powder Tower & Bastion Hill Park', lat: 56.9513, lng: 24.1088, order: 5, description: 'Edge of medieval ramparts opening into canal park.' },
      { name: 'Freedom Monument', lat: 56.9515, lng: 24.1133, order: 6, description: 'Gateway leading straight toward Centrs & Art Nouveau district.' },
    ],
  },
};
