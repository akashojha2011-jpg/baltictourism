import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPublishedGuides } from '@/lib/links';
import { SITE } from '@/data/site';

export const GET: APIRoute = async () => {
  const allGuides = await getCollection('guides');
  // Sitemap strictly includes ONLY published guides (never drafts).
  const published = getPublishedGuides(allGuides);

  const staticPaths = ['/', '/about/', '/contact/', '/privacy/', '/affiliate-disclosure/', '/search/'];
  const urls = [
    ...staticPaths.map((p) => ({
      loc: new URL(p, SITE.url).toString(),
      lastmod: undefined as string | undefined,
    })),
    ...published.map((g) => ({
      loc: new URL(g.data.url, SITE.url).toString(),
      lastmod: g.data.updatedAt || g.data.lastChecked || undefined,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
