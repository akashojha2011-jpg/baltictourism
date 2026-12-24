import type { GuideBlockData } from './types';

/**
 * Block data for E01 — Things to do in Tallinn.
 * Checked date: 2026-12-22 against official operator websites and 2026 published schedules.
 */
export const E01_DATA: GuideBlockData = {
  priceTable: {
    title: 'Key Tallinn Attractions: 2026 Prices & Hours',
    caption: 'Checked 2026-12-22 from official museum websites and published 2026 fee schedules.',
    rows: [
      {
        item: 'Seaplane Harbour (Lennusadam) — combined ticket',
        priceEur: '€22 adult / €11 concession / €40 family',
        notes: 'Includes Hangar, temporary exhibition, museum ships Suur Tõll & Valvas. Audio tour €5.',
        sourceLabel: 'meremuuseum.ee',
        sourceUrl: 'https://meremuuseum.ee/lennusadam/en/tickets/',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Maritime Museum Combined (Seaplane Harbour + Fat Margaret)',
        priceEur: '€30 adult / €15 concession / €60 family',
        notes: 'Single entry to each site within 1 week of purchase.',
        sourceLabel: 'meremuuseum.ee',
        sourceUrl: 'https://meremuuseum.ee/lennusadam/en/tickets/',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Vabamu Museum of Occupations and Freedom (Toompea 8b)',
        priceEur: '€15 standard / €10 discount / €30 family',
        notes: 'Hours: Wed–Sun 11:00–18:00. E-guide available in English and 7 other languages.',
        sourceLabel: 'vabamu.ee',
        sourceUrl: 'https://vabamu.ee/en/visit/',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'KGB Prison Cells (Pagari 1)',
        priceEur: '€10 standard / €8 discount',
        notes: 'Permanent exhibition in Estonian and English. Open Wed–Sun 11:00–18:00.',
        sourceLabel: 'vabamu.ee',
        sourceUrl: 'https://vabamu.ee/en/visit/',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Tallinn TV Tower (Teletorn)',
        priceEur: '€18 online / €19 on-site (€10 evening from 17:00)',
        notes: 'Daily 10:00–19:00 (last entry 1 hr early); disc €13/€14, family €36/€37. Poor-visibility stamp allows free return.',
        sourceLabel: 'teletorn.ee',
        sourceUrl: 'https://www.teletorn.ee/en/',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Kumu Art Museum (Kadriorg)',
        priceEur: '€10–€15 typical single adult',
        notes: 'Tue/Wed/Fri/Sat/Sun 10:00–18:00, Thu 10:00–20:00, closed Mon. Multi-branch passes up to €30+.',
        sourceLabel: 'ekm.ee',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Kiek in de Kök Fortifications Museum & Bastion Passages',
        priceEur: '€16 adult / €10 concession / €32 family',
        notes: 'Combined tower + bastion tunnels ticket. Closed Dec 24–26 & Jan 1.',
        sourceLabel: 'linnamuuseum.ee',
        sourceUrl: 'https://www.linnamuuseum.ee/en/kiek-in-de-kok/tickets-opening-hours/',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Estonian Open Air Museum (EVM)',
        priceEur: 'Summer €18 / Winter €14 adult',
        notes: 'Summer (Apr 23–Sep 28): €18/€12 disc/€38 family; Winter (Sep 29–Apr 22): €14/€10/€30. Park 10:00–19:00 (exhibits to 17:00).',
        sourceLabel: 'evm.ee',
        dateChecked: '2026-12-22',
        verified: true,
      },
      {
        item: 'Old Town viewpoints (Kohtuotsa, Patkuli) & Town Hall Square',
        priceEur: '€0 (free outdoor areas)',
        notes: 'Open year-round public streets and viewing terraces; watch for icy cobblestones in winter.',
        dateChecked: '2026-12-22',
        verified: true,
      },
    ],
  },
  map: {
    mode: 'pins',
    center: [59.442, 24.755],
    zoom: 12,
    caption: 'Locations of Tallinn attractions covered in this guide. Check opening days before grouping stops.',
    points: [
      { name: 'Tallinn Old Town / Town Hall Square', lat: 59.437, lng: 24.7453, order: 1, description: 'Free outdoor historic core and starting point.' },
      { name: 'Vabamu Museum (Toompea 8b)', lat: 59.4337, lng: 24.7393, order: 2, description: '€15 standard, Wed–Sun 11:00–18:00 (vabamu.ee).' },
      { name: 'KGB Prison Cells (Pagari 1)', lat: 59.4398, lng: 24.7469, order: 3, description: '€10 standard (vabamu.ee).' },
      { name: 'Fat Margaret (Maritime Museum)', lat: 59.4424, lng: 24.7497, order: 4, description: 'Included in €30 combined Maritime Museum ticket.' },
      { name: 'Seaplane Harbour (Lennusadam)', lat: 59.4517, lng: 24.7385, order: 5, description: '€22 combined hangar + ships ticket (meremuuseum.ee).' },
      { name: 'Tallinn TV Tower (Teletorn)', lat: 59.4712, lng: 24.8875, order: 6, description: '€18 online / €10 evening from 17:00 (teletorn.ee).' },
    ],
  },
};
