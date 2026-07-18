// Post-build sitemap normaliser. Two jobs:
//
// 1. Trailing slashes — Analog emits <loc> URLs without a trailing slash
//    (e.g. /blog), but Netlify 301-redirects directory paths to their
//    trailing-slash form (/blog/). A sitemap full of redirecting URLs makes
//    Google Search Console report "Page with redirect" and skip the submitted
//    URL. We rewrite each <loc> to the trailing-slash form Netlify serves.
//
// 2. Missing pages — Analog only lists explicitly-configured prerender routes,
//    so crawl-discovered pages (e.g. /blog/tag/<slug>/) are prerendered but
//    absent from the sitemap. We scan the built output and add any prerendered
//    page (a directory with an index.html) that isn't already listed.
import { readdir, readFile, writeFile } from 'node:fs/promises';

const PUBLIC_DIR = 'dist/analog/public';
const SITEMAP = `${PUBLIC_DIR}/sitemap.xml`;
const ORIGIN = 'https://anglebrackets.dev';

const withTrailingSlash = (url) => {
  const u = new URL(url);
  if (u.pathname.endsWith('/')) return url;
  const lastSegment = u.pathname.split('/').pop() ?? '';
  if (lastSegment.includes('.')) return url; // points at a file — leave as-is
  u.pathname += '/';
  return u.toString();
};

let xml = await readFile(SITEMAP, 'utf8');

// 1. Normalise existing <loc> URLs to trailing-slash form.
let normalised = 0;
xml = xml.replace(/<loc>([^<]+)<\/loc>/g, (_, url) => {
  const next = withTrailingSlash(url.trim());
  if (next !== url.trim()) normalised++;
  return `<loc>${next}</loc>`;
});

// Collect the URLs already present so we don't duplicate them.
const existing = new Set(
  [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()),
);

// 2. Derive a URL for every prerendered page (dir containing index.html).
const entries = await readdir(PUBLIC_DIR, { recursive: true });
const today = new Date().toISOString().slice(0, 10);
const additions = [];
for (const entry of entries) {
  const rel = entry.replaceAll('\\', '/');
  if (!rel.endsWith('index.html')) continue;
  const dir = rel.slice(0, -'index.html'.length); // '' for root, 'blog/tag/x/' etc.
  const path = `/${dir}`.replace(/\/+/g, '/'); // '/blog/tag/x/'
  const url = `${ORIGIN}${path.endsWith('/') ? path : path + '/'}`;
  if (existing.has(url)) continue;
  existing.add(url);
  additions.push(`  <url>\n    <loc>${url}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`);
}

if (additions.length) {
  xml = xml.replace('</urlset>', `${additions.join('\n')}\n</urlset>`);
}

await writeFile(SITEMAP, xml);
console.log(
  `fix-sitemap: normalised ${normalised} URL(s), added ${additions.length} missing page(s)`,
);
