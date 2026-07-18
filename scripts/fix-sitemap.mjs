// Post-build: normalise sitemap URLs to the trailing-slash form Netlify serves.
//
// Analog emits <loc> URLs without a trailing slash (e.g. /blog), but Netlify
// 301-redirects directory paths to their trailing-slash form (/blog/). A
// sitemap full of redirecting URLs makes Google Search Console report
// "Page with redirect" and skip indexing the submitted URL. Appending the
// slash here makes every sitemap URL resolve to a direct 200.
import { readFile, writeFile } from 'node:fs/promises';

const SITEMAP = 'dist/analog/public/sitemap.xml';

const withTrailingSlash = (url) => {
  const u = new URL(url);
  // Already slashed, or points at a file (has an extension) — leave as-is.
  if (u.pathname.endsWith('/')) return url;
  const lastSegment = u.pathname.split('/').pop() ?? '';
  if (lastSegment.includes('.')) return url;
  u.pathname += '/';
  return u.toString();
};

const xml = await readFile(SITEMAP, 'utf8');
let changed = 0;
const fixed = xml.replace(/<loc>([^<]+)<\/loc>/g, (_, url) => {
  const next = withTrailingSlash(url.trim());
  if (next !== url.trim()) changed++;
  return `<loc>${next}</loc>`;
});

await writeFile(SITEMAP, fixed);
console.log(`fix-sitemap: normalised ${changed} URL(s) to trailing-slash form`);
