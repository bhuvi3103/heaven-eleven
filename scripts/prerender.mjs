import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const ssrDir = path.join(rootDir, '.ssr-tmp');

const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf-8');

const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { PRERENDER_PATHS, SITEMAP_ENTRIES, renderRoute } = await import(ssrEntryUrl);

const seoBlockPattern = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/;
const outletPattern = /<!-- SSR_OUTLET -->/;

if (!seoBlockPattern.test(template) || !outletPattern.test(template)) {
  throw new Error('dist/index.html is missing SEO_HEAD or SSR_OUTLET markers.');
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

for (const routePath of PRERENDER_PATHS) {
  const { appHtml, headTags } = renderRoute(routePath);
  const html = template
    .replace(seoBlockPattern, headTags)
    .replace(outletPattern, appHtml);

  let outFile;
  if (routePath === '/') {
    outFile = path.join(distDir, 'index.html');
  } else if (routePath === '/404') {
    outFile = path.join(distDir, '404.html');
  } else {
    const cleanRel = routePath.replace(/^\/+/, '');
    outFile = path.join(distDir, cleanRel, 'index.html');
  }

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf-8');
}

const lastmod = new Date().toISOString().slice(0, 10);
const urlNodes = SITEMAP_ENTRIES.map(
  (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
).join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(
  `Pre-rendered ${PRERENDER_PATHS.length} routes and generated sitemap.xml (${SITEMAP_ENTRIES.length} URLs).`
);
