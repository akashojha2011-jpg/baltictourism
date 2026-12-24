import { defineCollection, z } from 'astro:content';

export const pageTypes = [
  'Pillar',
  'City or island guide',
  'Things to do',
  'Where to stay',
  'Walking route',
  'Itinerary',
  'Getting there',
  'Neighborhood guide',
  'List guide',
  'Is it worth it',
  'Food guide',
  'Nature guide',
  'Seasonal guide',
  'Planning guide',
  'Costs',
] as const;

export const countries = ['All three', 'Estonia', 'Latvia', 'Lithuania'] as const;

const photoCreditSchema = z.object({
  provider: z.enum(['unsplash', 'pexels', 'wikimedia', 'local']),
  url: z.string(),
  alt: z.string(),
  photographerName: z.string(),
  photographerUrl: z.string().optional(),
  photoPageUrl: z.string(),
  license: z.string().optional(),
  licenseUrl: z.string().optional(),
  caption: z.string().optional(),
  downloadLocation: z.string().optional(),
});

const sourceSchema = z.object({
  label: z.string(),
  url: z.string().optional(),
  checkedDate: z.string(),
  verified: z.boolean().default(true),
  note: z.string().optional(),
});

const guidesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    // --- Workbook metadata (managed safely by scripts/import-plan.ts) ---
    id: z.string(),
    wave: z.number().int().min(1).max(3),
    planStatus: z.string().default('Not started'),
    country: z.enum(countries),
    cityArea: z.string().default(''),
    pageType: z.enum(pageTypes),
    title: z.string(),
    url: z.string(),
    primaryKeyword: z.string().default(''),
    secondaryKeywords: z.array(z.string()).default([]),
    searchIntent: z.string().default('Informational'),
    monthlyVolume: z.string().default(''),
    difficulty: z.string().default(''),
    parentId: z.string().default(''),
    linkToIds: z.array(z.string()).default([]),
    h2Outline: z.array(z.string()).default([]),
    pluginBlocks: z.array(z.string()).default([]),
    metaTitle: z.string(),
    metaDescriptionDraft: z.string().default(''),
    photoSearchTerm: z.string().default(''),

    // --- Editorial fields (preserved across re-imports) ---
    status: z.enum(['draft', 'published']).default('draft'),
    metaDescription: z.string().default(''),
    summary: z.string().default(''),
    lastChecked: z.string().default(''),
    readTimeMinutes: z.number().int().positive().optional(),
    heroPhoto: photoCreditSchema.optional(),
    sources: z.array(sourceSchema).default([]),
    dataKey: z.string().default(''),
    isDummyContent: z.boolean().default(false),
    skipThisIf: z.array(z.string()).default([]),
    quickAnswer: z.string().default(''),
    quickAnswerPoints: z.array(z.string()).default([]),
    updatedAt: z.string().default(''),
  }),
});

export const collections = {
  guides: guidesCollection,
};
