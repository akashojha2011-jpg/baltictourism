import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getVisibleGuides } from '@/lib/links';

export const GET: APIRoute = async () => {
  const allGuides = await getCollection('guides');
  // Production builds strictly index ONLY published guides.
  const visible = getVisibleGuides(allGuides);

  const items = visible.map((g) => ({
    id: g.data.id,
    title: g.data.title,
    url: g.data.url,
    country: g.data.country,
    cityArea: g.data.cityArea,
    pageType: g.data.pageType,
    keywords: [g.data.primaryKeyword, ...g.data.secondaryKeywords].filter(Boolean).join(' '),
    summary: g.data.metaDescription || g.data.summary || g.data.metaDescriptionDraft,
    isDraft: g.data.status !== 'published',
    image: g.data.heroPhoto
      ? { url: g.data.heroPhoto.url, alt: g.data.heroPhoto.alt }
      : null,
  }));

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
