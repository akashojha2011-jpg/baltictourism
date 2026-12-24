import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.join(process.cwd(), 'dist');

function walkHtml(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function targetExists(rawHref) {
  const clean = rawHref.split('#')[0].split('?')[0];
  if (!clean || clean === '/') {
    return fs.existsSync(path.join(DIST_DIR, 'index.html'));
  }
  const rel = clean.replace(/^\/+/, '');
  if (fs.existsSync(path.join(DIST_DIR, rel))) return true;
  if (fs.existsSync(path.join(DIST_DIR, rel, 'index.html'))) return true;
  if (fs.existsSync(path.join(DIST_DIR, `${rel}.html`))) return true;
  return false;
}

function check() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('dist/ folder not found. Run npm run build first.');
    process.exit(1);
  }

  const htmlFiles = walkHtml(DIST_DIR);
  const broken = [];
  const draftLeaks = [];

  for (const file of htmlFiles) {
    const relFile = path.relative(DIST_DIR, file);
    const content = fs.readFileSync(file, 'utf8');

    if (content.includes('data-draft-banner="true"')) {
      draftLeaks.push(relFile);
    }

    const hrefRegex = /<a\s+[^>]*href="([^"]+)"/gi;
    let m;
    while ((m = hrefRegex.exec(content)) !== null) {
      const href = m[1].trim();
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:')
      ) {
        continue;
      }
      if (!targetExists(href)) {
        broken.push({ page: relFile, href });
      }
    }

    const srcRegex = /<img\s+[^>]*src="([^"]+)"/gi;
    while ((m = srcRegex.exec(content)) !== null) {
      const src = m[1].trim();
      if (!src || src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
        continue;
      }
      if (!targetExists(src)) {
        broken.push({ page: relFile, href: `img:${src}` });
      }
    }
  }

  // Check sitemap.xml URLs exist in dist/
  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    const xml = fs.readFileSync(sitemapPath, 'utf8');
    const locRegex = /<loc>([^<]+)<\/loc>/gi;
    let sm;
    while ((sm = locRegex.exec(xml)) !== null) {
      try {
        const u = new URL(sm[1]);
        if (!targetExists(u.pathname)) {
          broken.push({ page: 'sitemap.xml', href: u.pathname });
        }
      } catch {
        broken.push({ page: 'sitemap.xml', href: sm[1] });
      }
    }
  }

  console.log(`Scanned ${htmlFiles.length} HTML files in dist/.`);
  if (draftLeaks.length > 0) {
    console.error(`Draft leakage detected in ${draftLeaks.length} production page(s):`, draftLeaks);
    process.exit(1);
  }
  if (broken.length > 0) {
    console.error(`Found ${broken.length} broken internal link(s):`);
    for (const b of broken) {
      console.error(`  - ${b.page} -> ${b.href}`);
    }
    process.exit(1);
  }
  console.log('No broken internal links and zero draft leakage in dist/.');
}

check();
