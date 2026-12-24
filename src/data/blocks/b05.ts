import type { GuideBlockData } from './types';

export const B05_DATA: GuideBlockData = {
  quickFactsChecked: '2026-12-22 (EES full launch Apr 10, 2026 & ETIAS not-yet-active / €20 fee verified on home-affairs.ec.europa.eu)',
  quickFacts: [
    { label: 'Schengen short-stay rule', value: '90 days in any 180', note: 'Combined across Estonia, Latvia & Lithuania' },
    { label: 'EES status (biometrics)', value: 'Fully operational', note: 'Live since April 10, 2026; replaces stamps' },
    { label: 'ETIAS status', value: 'NOT yet active', note: 'No applications collected yet; €20 fee set' },
    { label: 'Internal Baltic borders', value: 'Open Schengen travel', note: 'Still carry your passport on coaches/trains' },
    { label: 'Non-EU visa requirements', value: 'Depends on nationality', note: 'Verify on official embassy/EU portal' },
    { label: 'ETIAS exact launch date', value: 'Not yet announced', note: 'EU will announce several months prior' },
  ],
  comparisonTable: {
    title: 'EES vs. ETIAS vs. Schengen Short-Stay Rules (Dec 2026)',
    caption: 'Verified directly from home-affairs.ec.europa.eu on 2026-12-22.',
    rows: [
      {
        option: 'Schengen 90/180-day limit',
        highlights: ['Covers all 3 Baltic states together', 'Plus rest of Schengen Area', 'Automatic digital tracking under EES'],
        cost: '€0',
        bestFor: 'Visa-exempt travelers (e.g., US, UK, Canada, Australia)',
        skipIf: 'You plan to stay beyond 90 days (requires national visa/permit)',
      },
      {
        option: 'Entry/Exit System (EES)',
        highlights: ['Fully operational since 10 April 2026', 'Fingerprints + facial photo', 'Replaces manual passport stamps'],
        cost: '€0 (automatic at border)',
        bestFor: 'All non-EU short-stay visitors crossing external borders',
        skipIf: 'You hold an EU/EEA/Swiss passport or eligible residence permit',
      },
      {
        option: 'ETIAS travel authorization',
        highlights: ['NOT currently in operation', 'No applications open yet', 'Will be announced months ahead'],
        cost: '€20 once active (was €7)',
        bestFor: 'Future visa-free travelers once formally launched',
        skipIf: 'Traveling right now — ignore paid third-party ETIAS sites',
      },
    ],
  },
};
