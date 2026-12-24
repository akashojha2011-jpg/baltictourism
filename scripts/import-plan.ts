import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import XLSX from 'xlsx';

const ROOT = process.cwd();
const WORKBOOK_CANDIDATES = [
  path.join(ROOT, 'Baltic site content plan.xlsx'),
  path.join(ROOT, 'Baltic_site_content_plan.xlsx'),
];
const CONTENT_DIR = path.join(ROOT, 'src', 'content', 'guides');
const REGISTRY_PATH = path.join(ROOT, 'src', 'data', 'plan-registry.json');

interface SheetRow {
  ID?: string | number;
  Wave?: string | number;
  Status?: string;
  Country?: string;
  'City / area'?: string;
  'Page type'?: string;
  'Title (H1)'?: string;
  URL?: string;
  'Primary keyword'?: string;
  'Secondary keywords'?: string;
  'Search intent'?: string;
  'Monthly volume'?: string | number;
  Difficulty?: string | number;
  'Parent ID'?: string;
  'Link to (IDs)'?: string;
  'H2 outline'?: string;
  'Plugin blocks'?: string;
  'Meta title'?: string;
  'Meta description (draft)'?: string;
  'Photo search term'?: string;
}

function findWorkbook(): string {
  for (const p of WORKBOOK_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error(
    `Could not find workbook. Looked in:\n${WORKBOOK_CANDIDATES.map((p) => `  - ${p}`).join('\n')}`
  );
}

function splitList(val: unknown, sep: RegExp): string[] {
  if (val === undefined || val === null) return [];
  return String(val)
    .split(sep)
    .map((s) => s.trim())
    .filter(Boolean);
}

function str(val: unknown): string {
  if (val === undefined || val === null) return '';
  return String(val).trim();
}

function buildInitialBody(meta: {
  id: string;
  title: string;
  h2Outline: string[];
  photoSearchTerm: string;
  pageType: string;
}): string {
  const sections = meta.h2Outline.map(
    (heading) =>
      `## ${heading}\n\n*[DUMMY PLACEHOLDER — ${meta.id} / ${meta.pageType}]* Replace this section with researched facts from official sources, dates checked, practical trade-offs, and honest "skip this if" notes. Do not invent personal experiences or unverified prices.\n`
  );

  return `\n{/* Auto-generated draft placeholder for ${meta.id}. Re-running npm run import will NEVER overwrite this body text. */}\n\n*[DRAFT PLACEHOLDER — ${meta.id}]* This page is currently a **draft** using clearly labeled dummy text for layout and template review. Suggested photo search term: \`${meta.photoSearchTerm || 'Baltic travel'}\`.\n\n${sections.join('\n')}`;
}

function serializeFrontmatter(data: Record<string, unknown>, body: string): string {
  // Ordered YAML keys for clean git diffs
  const orderedKeys = [
    'id',
    'wave',
    'planStatus',
    'status',
    'country',
    'cityArea',
    'pageType',
    'title',
    'url',
    'primaryKeyword',
    'secondaryKeywords',
    'searchIntent',
    'monthlyVolume',
    'difficulty',
    'parentId',
    'linkToIds',
    'h2Outline',
    'pluginBlocks',
    'metaTitle',
    'metaDescriptionDraft',
    'metaDescription',
    'photoSearchTerm',
    'summary',
    'quickAnswer',
    'skipThisIf',
    'lastChecked',
    'readTimeMinutes',
    'dataKey',
    'isDummyContent',
    'heroPhoto',
    'sources',
    'updatedAt',
  ];

  const ordered: Record<string, unknown> = {};
  for (const k of orderedKeys) {
    if (k in data && data[k] !== undefined) {
      ordered[k] = data[k];
    }
  }
  for (const k of Object.keys(data)) {
    if (!(k in ordered) && data[k] !== undefined) {
      ordered[k] = data[k];
    }
  }

  return matter.stringify(body.startsWith('\n') ? body : `\n${body}`, ordered);
}

function main() {
  const workbookPath = findWorkbook();
  console.log(`Reading workbook: ${path.basename(workbookPath)}`);

  const wb = XLSX.readFile(workbookPath);
  const pagesSheet = wb.Sheets['Pages'];
  if (!pagesSheet) {
    throw new Error('Workbook is missing required "Pages" sheet.');
  }

  const rows = XLSX.utils.sheet_to_json<SheetRow>(pagesSheet, { defval: '' });
  fs.mkdirSync(CONTENT_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(REGISTRY_PATH), { recursive: true });

  let created = 0;
  let updated = 0;
  let skipped = 0;

  const registry: Array<{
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
  }> = [];

  for (const row of rows) {
    const id = str(row.ID);
    const url = str(row.URL);
    if (!id || !url) {
      skipped += 1;
      continue;
    }

    const waveNum = Number(row.Wave) || 1;
    const h2Outline = splitList(row['H2 outline'], /\|/);
    const pluginBlocks = splitList(row['Plugin blocks'], /,/);
    const linkToIds = splitList(row['Link to (IDs)'], /,/);
    const secondaryKeywords = splitList(row['Secondary keywords'], /;/);
    const title = str(row['Title (H1)']);
    const metaTitle = str(row['Meta title']) || title;
    const metaDescriptionDraft = str(row['Meta description (draft)']);
    const photoSearchTerm = str(row['Photo search term']);
    const pageType = str(row['Page type']);
    const country = str(row.Country) || 'All three';
    const cityArea = str(row['City / area']);
    const parentId = str(row['Parent ID']);

    registry.push({
      id,
      wave: waveNum,
      country,
      cityArea,
      pageType,
      title,
      url: url.endsWith('/') ? url : `${url}/`,
      parentId,
      linkToIds,
      metaTitle,
      photoSearchTerm,
    });

    const filename = `${id.toLowerCase()}.mdx`;
    const filePath = path.join(CONTENT_DIR, filename);

    // Strictly workbook-managed metadata
    const workbookMeta = {
      id,
      wave: waveNum,
      planStatus: str(row.Status) || 'Not started',
      country,
      cityArea,
      pageType,
      title,
      url: url.endsWith('/') ? url : `${url}/`,
      primaryKeyword: str(row['Primary keyword']),
      secondaryKeywords,
      searchIntent: str(row['Search intent']) || 'Informational',
      monthlyVolume: str(row['Monthly volume']),
      difficulty: str(row.Difficulty),
      parentId,
      linkToIds,
      h2Outline,
      pluginBlocks,
      metaTitle,
      metaDescriptionDraft,
      photoSearchTerm,
    };

    if (fs.existsSync(filePath)) {
      // SAFE UPDATE: update ONLY workbook metadata; preserve ALL user-edited fields & body verbatim!
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = matter(raw);
      const mergedData: Record<string, unknown> = {
        ...parsed.data,
        ...workbookMeta,
        // Preserve editorial fields if user edited them
        status: parsed.data.status || 'draft',
        metaDescription: parsed.data.metaDescription ?? '',
        summary: parsed.data.summary ?? '',
        quickAnswer: parsed.data.quickAnswer ?? '',
        quickAnswerPoints: parsed.data.quickAnswerPoints ?? [],
        skipThisIf: parsed.data.skipThisIf ?? [],
        lastChecked: parsed.data.lastChecked ?? '',
        dataKey: parsed.data.dataKey ?? 'dummy',
        isDummyContent: parsed.data.isDummyContent ?? true,
        sources: parsed.data.sources ?? [],
        updatedAt: parsed.data.updatedAt ?? '',
      };

      const nextContent = serializeFrontmatter(mergedData, parsed.content);
      fs.writeFileSync(filePath, nextContent, 'utf8');
      updated += 1;
    } else {
      // New page defaults strictly to draft + clearly labeled dummy body
      const initialData: Record<string, unknown> = {
        ...workbookMeta,
        status: 'draft',
        metaDescription: '',
        summary: `[DUMMY PREVIEW] Placeholder summary for ${title}. Replace with researched facts before publishing.`,
        quickAnswer: '',
        skipThisIf: [],
        lastChecked: '',
        dataKey: 'dummy',
        isDummyContent: true,
        sources: [],
        updatedAt: '',
      };

      const body = buildInitialBody({
        id,
        title,
        h2Outline,
        photoSearchTerm,
        pageType,
      });

      fs.writeFileSync(filePath, serializeFrontmatter(initialData, body), 'utf8');
      created += 1;
    }
  }

  fs.writeFileSync(REGISTRY_PATH, JSON.stringify(registry, null, 2) + '\n', 'utf8');

  console.log(
    `Done! Rows processed: ${rows.length} | Created: ${created} | Metadata updated (body preserved): ${updated} | Skipped: ${skipped}`
  );
  console.log(`Updated plan registry: ${path.relative(ROOT, REGISTRY_PATH)} (${registry.length} entries)`);
}

main();
