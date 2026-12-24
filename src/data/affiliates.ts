/**
 * Central affiliate link configuration.
 *
 * Leave `url` empty ("") to automatically hide that affiliate box across the site.
 * When you add real partner URLs, every link renders with `rel="sponsored nofollow"`.
 */

export type AffiliateCategory =
  | 'hotel'
  | 'tour'
  | 'transfer'
  | 'carRental'
  | 'ferry'
  | 'esim'
  | 'insurance';

export interface AffiliateOffer {
  id: string;
  category: AffiliateCategory;
  partnerName: string;
  heading: string;
  description: string;
  ctaLabel: string;
  /** Leave blank to hide this box automatically */
  url: string;
  meta?: string;
}

export const AFFILIATE_CONFIG: Record<string, AffiliateOffer> = {
  // --- Accommodation ---
  'hotel-tallinn': {
    id: 'hotel-tallinn',
    category: 'hotel',
    partnerName: 'Placeholder Hotel Partner',
    heading: 'Compare stays in Tallinn',
    description: 'Check current availability and cancellation terms near the Old Town, Rotermann, or Kalamaja.',
    ctaLabel: 'Browse Tallinn hotels',
    url: '',
    meta: 'Add your partner URL in src/data/affiliates.ts to display this box.',
  },
  'hotel-riga': {
    id: 'hotel-riga',
    category: 'hotel',
    partnerName: 'Placeholder Hotel Partner',
    heading: 'Compare stays in Riga',
    description: 'Compare Old Town, Quiet Centre, and Centrs neighborhoods with flexible rates.',
    ctaLabel: 'Browse Riga hotels',
    url: '',
  },
  'hotel-vilnius': {
    id: 'hotel-vilnius',
    category: 'hotel',
    partnerName: 'Placeholder Hotel Partner',
    heading: 'Compare stays in Vilnius',
    description: 'Filter stays by Old Town walkability, Naujamiestis value, or station access.',
    ctaLabel: 'Browse Vilnius hotels',
    url: '',
  },
  'hotel-default': {
    id: 'hotel-default',
    category: 'hotel',
    partnerName: 'Placeholder Hotel Partner',
    heading: 'Compare Baltic accommodation',
    description: 'Check seasonal rates across Tallinn, Riga, Vilnius, and smaller towns.',
    ctaLabel: 'Search stays',
    url: '',
  },

  // --- Tours & activities ---
  'tour-tallinn': {
    id: 'tour-tallinn',
    category: 'tour',
    partnerName: 'Placeholder Tour Partner',
    heading: 'Guided walks & day tours in Tallinn',
    description: 'Small-group Old Town walks and guided day trips when you prefer context over self-guiding.',
    ctaLabel: 'View Tallinn tours',
    url: '',
  },
  'tour-riga': {
    id: 'tour-riga',
    category: 'tour',
    partnerName: 'Placeholder Tour Partner',
    heading: 'Guided walks & day tours in Riga',
    description: 'Art Nouveau, Central Market, and Sigulda excursions with listed durations and cancellation rules.',
    ctaLabel: 'View Riga tours',
    url: '',
  },
  'tour-vilnius': {
    id: 'tour-vilnius',
    category: 'tour',
    partnerName: 'Placeholder Tour Partner',
    heading: 'Guided walks & day tours in Vilnius',
    description: 'Compare guided Old Town walks, Trakai trips, and heritage tours.',
    ctaLabel: 'View Vilnius tours',
    url: '',
  },
  'tour-default': {
    id: 'tour-default',
    category: 'tour',
    partnerName: 'Placeholder Tour Partner',
    heading: 'Compare guided Baltic tours',
    description: 'Useful if you have limited time or want transport bundled for rural stops.',
    ctaLabel: 'Browse tours',
    url: '',
  },

  // --- Transfers & intercity ---
  'transfer-tallinn-airport': {
    id: 'transfer-tallinn-airport',
    category: 'transfer',
    partnerName: 'Placeholder Transfer Partner',
    heading: 'Private transfer from Tallinn Airport',
    description: 'Compare fixed-price pickup options if arriving late at night or traveling with heavy luggage.',
    ctaLabel: 'Check transfer prices',
    url: '',
  },
  'transfer-default': {
    id: 'transfer-default',
    category: 'transfer',
    partnerName: 'Placeholder Transfer Partner',
    heading: 'Compare airport transfers & buses',
    description: 'Check current fares and luggage rules before you land or cross borders.',
    ctaLabel: 'Check options',
    url: '',
  },

  // --- Car rental ---
  'car-default': {
    id: 'car-default',
    category: 'carRental',
    partnerName: 'Placeholder Car Rental Partner',
    heading: 'Compare Baltic car rentals',
    description: 'Always verify cross-border permissions, one-way drop fees, and winter tire coverage before booking.',
    ctaLabel: 'Compare rental cars',
    url: '',
  },

  // --- Ferries ---
  'ferry-default': {
    id: 'ferry-default',
    category: 'ferry',
    partnerName: 'Placeholder Ferry Partner',
    heading: 'Compare Baltic ferry crossings',
    description: 'Check schedules between Tallinn, Helsinki, and Stockholm.',
    ctaLabel: 'Check ferry routes',
    url: '',
  },

  // --- eSIM & Travel Insurance ---
  'esim-default': {
    id: 'esim-default',
    category: 'esim',
    partnerName: 'Placeholder eSIM Partner',
    heading: 'Multi-country European eSIM',
    description: 'Compare data plans covering Estonia, Latvia, and Lithuania without swapping physical SIMs.',
    ctaLabel: 'Compare eSIM plans',
    url: '',
  },
  'insurance-default': {
    id: 'insurance-default',
    category: 'insurance',
    partnerName: 'Placeholder Insurance Partner',
    heading: 'Travel insurance for Schengen trips',
    description: 'Compare medical, cancellation, and winter activity coverage for EU/Schengen visits.',
    ctaLabel: 'Compare policies',
    url: '',
  },
};

export function getAffiliateOffer(key: string): AffiliateOffer | null {
  const offer = AFFILIATE_CONFIG[key];
  if (!offer) return null;
  if (!offer.url || offer.url.trim() === '') return null;
  return offer;
}
