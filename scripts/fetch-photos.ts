/**
 * Local-only photo helper for Unsplash & Pexels (manual curation).
 *
 * Reads API keys from `.env` (UNSPLASH_ACCESS_KEY / PEXELS_API_KEY).
 * NEVER expose these keys in Astro components or PUBLIC_ env vars.
 *
 * Usage:
 *   npm run photos -- --provider unsplash --query "Tallinn old town" --count 5
 *   npm run photos -- --provider pexels --query "Riga Art Nouveau" --count 5
 *   npm run photos -- --trigger-download "https://api.unsplash.com/photos/ID/download?ixid=..."
 */

import fs from 'node:fs';
import path from 'node:path';

function loadEnv() {
  const envPath = path.join(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function getArg(name: string, fallback = ''): string {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx === -1 || idx + 1 >= process.argv.length) return fallback;
  return process.argv[idx + 1];
}

async function searchUnsplash(query: string, count: number) {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) {
    console.error('Missing UNSPLASH_ACCESS_KEY in .env');
    process.exit(1);
  }
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${count}&orientation=landscape`;
  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${key}` },
  });
  if (!res.ok) {
    throw new Error(`Unsplash API error: ${res.status} ${res.statusText}`);
  }
  const data = (await res.json()) as {
    results: Array<{
      id: string;
      alt_description?: string;
      description?: string;
      width: number;
      height: number;
      urls: { regular: string };
      links: { html: string; download_location: string };
      user: { name: string; links: { html: string } };
    }>;
  };
  console.log(`\nUnsplash candidates for "${query}":\n`);
  for (const [i, item] of data.results.entries()) {
    console.log(`${i + 1}. ${item.alt_description || item.description || item.id}`);
    console.log(`   Size: ${item.width}x${item.height}`);
    console.log(`   Hotlink URL: ${item.urls.regular}`);
    console.log(`   Photographer: ${item.user.name} (${item.user.links.html})`);
    console.log(`   Photo page: ${item.links.html}`);
    console.log(`   Download ping: ${item.links.download_location}\n`);
  }
}

async function searchPexels(query: string, count: number) {
  const key = process.env.PEXELS_API_KEY;
  if (!key) {
    console.error('Missing PEXELS_API_KEY in .env');
    process.exit(1);
  }
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${count}&orientation=landscape`;
  const res = await fetch(url, {
    headers: { Authorization: key },
  });
  if (!res.ok) {
    throw new Error(`Pexels API error: ${res.status} ${res.statusText}`);
  }
  const data = (await res.json()) as {
    photos: Array<{
      id: number;
      alt?: string;
      width: number;
      height: number;
      url: string;
      photographer: string;
      photographer_url: string;
      src: { large2x: string };
    }>;
  };
  console.log(`\nPexels candidates for "${query}":\n`);
  for (const [i, item] of data.photos.entries()) {
    console.log(`${i + 1}. ${item.alt || item.id}`);
    console.log(`   Size: ${item.width}x${item.height}`);
    console.log(`   Hotlink URL: ${item.src.large2x}`);
    console.log(`   Photographer: ${item.photographer} (${item.photographer_url})`);
    console.log(`   Photo page: ${item.url}\n`);
  }
}

async function triggerUnsplashDownload(downloadLocation: string) {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) {
    console.error('Missing UNSPLASH_ACCESS_KEY in .env');
    process.exit(1);
  }
  const res = await fetch(downloadLocation, {
    headers: { Authorization: `Client-ID ${key}` },
  });
  if (!res.ok) {
    throw new Error(`Unsplash download ping failed: ${res.status} ${res.statusText}`);
  }
  console.log('Triggered Unsplash download_location ping successfully.');
}

async function main() {
  loadEnv();
  const trigger = getArg('trigger-download');
  if (trigger) {
    await triggerUnsplashDownload(trigger);
    return;
  }
  const provider = getArg('provider', 'unsplash').toLowerCase();
  const query = getArg('query');
  const count = Number(getArg('count', '5')) || 5;
  if (!query) {
    console.log('Usage: npm run photos -- --provider unsplash|pexels --query "Tallinn old town" --count 5');
    console.log('   or: npm run photos -- --trigger-download "<unsplash_download_location_url>"');
    process.exit(0);
  }
  if (provider === 'pexels') {
    await searchPexels(query, count);
  } else {
    await searchUnsplash(query, count);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
