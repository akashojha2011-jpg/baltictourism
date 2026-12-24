import type { CollectionEntry } from 'astro:content';

export type GuideEntry = CollectionEntry<'guides'>;

export interface PlanRegistryEntry {
  id: string;
  wave: number;
  country: string;
  cityArea: string;
  pageType: string;
  title: string;
  url: string;
  parentId: string;
  linkToIds: string[];
  metaTitle: string;
  photoSearchTerm: string;
}

export interface ResolvedLink {
  id: string;
  title: string;
  url: string;
  country: string;
  cityArea: string;
  pageType: string;
  isDraft: boolean;
  image?: {
    url: string;
    alt: string;
  };
}

const FALLBACK_PARENT_MAP: Record<string, string> = {
  // Wave 1 pages whose workbook parent is in Wave 2 (C19, C16)
  L15: 'P6',
  L16: 'P6',
};

export function isDraftPreviewEnabled(): boolean {
  return false;
}

/**
 * Return guides visible across navigation, search, homepage, and links.
 * Strictly returns only `status === 'published'` so unwritten Wave 2/3 draft
 * stubs never appear as broken/dummy entries even during local preview.
 */
export function getVisibleGuides(allGuides: GuideEntry[]): GuideEntry[] {
  return allGuides.filter((g) => g.data.status === 'published');
}

export function getPublishedGuides(allGuides: GuideEntry[]): GuideEntry[] {
  return allGuides.filter((g) => g.data.status === 'published');
}

export function indexGuidesById(guides: GuideEntry[]): Map<string, GuideEntry> {
  const map = new Map<string, GuideEntry>();
  for (const g of guides) {
    map.set(g.data.id, g);
  }
  return map;
}

/**
 * Resolve a list of workbook IDs to live links.
 * In production, any draft/unpublished ID is silently skipped.
 */
export function resolveGuideLinks(
  ids: string[],
  allGuides: GuideEntry[],
  opts?: { limit?: number; excludeId?: string }
): ResolvedLink[] {
  const visible = getVisibleGuides(allGuides);
  const byId = indexGuidesById(visible);
  const seen = new Set<string>();
  const results: ResolvedLink[] = [];

  for (const rawId of ids) {
    const id = rawId.trim();
    if (!id || id === opts?.excludeId || seen.has(id)) continue;
    const entry = byId.get(id);
    if (!entry) continue;
    seen.add(id);
    results.push({
      id: entry.data.id,
      title: entry.data.metaTitle || entry.data.title,
      url: entry.data.url,
      country: entry.data.country,
      cityArea: entry.data.cityArea,
      pageType: entry.data.pageType,
      isDraft: entry.data.status !== 'published',
      ...(entry.data.heroPhoto
        ? { image: { url: entry.data.heroPhoto.url, alt: entry.data.heroPhoto.alt } }
        : {}),
    });
    if (opts?.limit && results.length >= opts.limit) break;
  }
  return results;
}

/**
 * Resolve the nearest visible parent for a guide (gracefully handling
 * Wave 1 children L15/L16 whose Wave 2 parents C19/C16 may not be published yet).
 */
export function resolveParentLink(
  guide: GuideEntry,
  allGuides: GuideEntry[]
): ResolvedLink | null {
  const visible = getVisibleGuides(allGuides);
  const byId = indexGuidesById(visible);
  const visited = new Set<string>();

  let candidateId = guide.data.parentId;
  while (candidateId && !visited.has(candidateId)) {
    visited.add(candidateId);
    const parent = byId.get(candidateId);
    if (parent) {
      return {
        id: parent.data.id,
        title: parent.data.metaTitle || parent.data.title,
        url: parent.data.url,
        country: parent.data.country,
        cityArea: parent.data.cityArea,
        pageType: parent.data.pageType,
        isDraft: parent.data.status !== 'published',
        ...(parent.data.heroPhoto
          ? { image: { url: parent.data.heroPhoto.url, alt: parent.data.heroPhoto.alt } }
          : {}),
      };
    }
    const fallback = FALLBACK_PARENT_MAP[candidateId] || FALLBACK_PARENT_MAP[guide.data.id];
    candidateId = fallback && !visited.has(fallback) ? fallback : '';
  }
  return null;
}

export interface BreadcrumbItem {
  label: string;
  url: string;
  isCurrent?: boolean;
}

/**
 * Build breadcrumb chain skipping unpublished ancestors automatically.
 * Always starts with Home and ends with the current page.
 */
export function buildBreadcrumbs(
  guide: GuideEntry,
  allGuides: GuideEntry[],
  registry?: PlanRegistryEntry[]
): BreadcrumbItem[] {
  const visible = getVisibleGuides(allGuides);
  const byId = indexGuidesById(visible);
  const regById = new Map<string, PlanRegistryEntry>();
  if (registry) {
    for (const r of registry) regById.set(r.id, r);
  }

  const ancestors: BreadcrumbItem[] = [];
  const visited = new Set<string>([guide.data.id]);
  let parentId = guide.data.parentId;

  while (parentId && !visited.has(parentId)) {
    visited.add(parentId);
    const visParent = byId.get(parentId);
    if (visParent) {
      const shortLabel =
        visParent.data.cityArea ||
        (visParent.data.country !== 'All three' && visParent.data.url.split('/').filter(Boolean).length === 1
          ? visParent.data.country
          : visParent.data.metaTitle.split(':')[0]);
      ancestors.unshift({
        label: shortLabel,
        url: visParent.data.url,
      });
      parentId = visParent.data.parentId;
    } else {
      // Walk up workbook registry to find a published ancestor (never linking unpublished)
      const regParent = regById.get(parentId);
      parentId = regParent?.parentId || FALLBACK_PARENT_MAP[guide.data.id] || '';
    }
  }

  const currentLabel =
    guide.data.cityArea && guide.data.pageType === 'Pillar'
      ? guide.data.cityArea
      : guide.data.metaTitle.split(':')[0];

  return [
    { label: 'Home', url: '/' },
    ...ancestors,
    { label: currentLabel, url: guide.data.url, isCurrent: true },
  ];
}

/**
 * Find all visible child/group guides for a Pillar or City guide.
 */
export function getChildGuides(
  parentGuide: GuideEntry,
  allGuides: GuideEntry[]
): ResolvedLink[] {
  const visible = getVisibleGuides(allGuides);
  const direct = visible.filter((g) => g.data.parentId === parentGuide.data.id);
  const linked = resolveGuideLinks(parentGuide.data.linkToIds, allGuides, {
    excludeId: parentGuide.data.id,
  });

  const seen = new Set<string>();
  const combined: ResolvedLink[] = [];
  for (const g of direct) {
    if (seen.has(g.data.id)) continue;
    seen.add(g.data.id);
    combined.push({
      id: g.data.id,
      title: g.data.metaTitle || g.data.title,
      url: g.data.url,
      country: g.data.country,
      cityArea: g.data.cityArea,
      pageType: g.data.pageType,
      isDraft: g.data.status !== 'published',
      ...(g.data.heroPhoto
        ? { image: { url: g.data.heroPhoto.url, alt: g.data.heroPhoto.alt } }
        : {}),
    });
  }
  for (const lk of linked) {
    if (seen.has(lk.id)) continue;
    seen.add(lk.id);
    combined.push(lk);
  }
  return combined;
}
