import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');
const TMP_BUNDLE = path.join(ROOT, 'node_modules', '.vite', 'kca-seo-gen.mjs');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function main() {
  fs.mkdirSync(path.dirname(TMP_BUNDLE), { recursive: true });
  await esbuild.build({
    entryPoints: [path.join(ROOT, 'src', 'lib', 'seoSchemaGenerator.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: TMP_BUNDLE,
    logLevel: 'silent',
  });

  const seoMod = await import(pathToFileURL(TMP_BUNDLE).href);
  const { generateLocalizedSeoMeta, getAllIndexableRoutes, SITE_ORIGIN } = seoMod;

  const baseHtmlPath = path.join(DIST_DIR, 'index.html');
  const template = fs.readFileSync(baseHtmlPath, 'utf8');
  const routes = getAllIndexableRoutes();
  const today = new Date().toISOString().slice(0, 10);

  for (const route of routes) {
    const meta = generateLocalizedSeoMeta(route);
    let html = template;

    // Replace title & primary meta tags
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`
    );
    html = html.replace(
      /<meta name="keywords" content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtml(meta.keywords)}" />`
    );
    html = html.replace(
      /<meta property="og:type" content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${escapeHtml(meta.ogType)}" />`
    );
    html = html.replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeHtml(meta.canonicalUrl)}" />`
    );
    html = html.replace(
      /<meta property="og:image" content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`
    );
    html = html.replace(
      /<meta property="og:image:alt" content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
    );
    html = html.replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}" />`
    );

    // Replace hreflang links with regional East African English targeting + x-default
    const hreflangBlock = [
      `<link rel="alternate" hreflang="en-UG" href="${escapeHtml(meta.canonicalUrl)}" />`,
      `<link rel="alternate" hreflang="en-KE" href="${escapeHtml(meta.canonicalUrl)}" />`,
      `<link rel="alternate" hreflang="en-TZ" href="${escapeHtml(meta.canonicalUrl)}" />`,
      `<link rel="alternate" hreflang="en-RW" href="${escapeHtml(meta.canonicalUrl)}" />`,
      `<link rel="alternate" hreflang="en" href="${escapeHtml(meta.canonicalUrl)}" />`,
      `<link rel="alternate" hreflang="x-default" href="${escapeHtml(meta.canonicalUrl)}" />`,
    ].join('\n    ');

    html = html.replace(
      /<link rel="alternate" hreflang="en" href="[^"]*"\s*\/?>\s*<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>/i,
      hreflangBlock
    );

    // Inject static JSON-LD inside <head> for zero-JS crawlers (Googlebot, OAI-SearchBot, PerplexityBot, Claude-SearchBot)
    const jsonLdTag = `<script id="kca-open-seo-schema" type="application/ld+json">${JSON.stringify(meta.schemaGraph).replace(/<\//g, '<\\/')}</script>`;
    html = html.replace('</head>', `    ${jsonLdTag}\n  </head>`);

    // Inject lightweight semantic crawlable HTML inside #root (cleanly replaced by React mount on client)
    const seoBodyHtml = [
      `<main data-seo-prerender="true" style="max-width:960px;margin:0 auto;padding:48px 24px;font-family:system-ui,sans-serif;color:#171717;">`,
      `<h1>${escapeHtml(meta.heading)}</h1>`,
      ...meta.bodyParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`),
      `<nav aria-label="Primary Links"><ul>${meta.bodyLinks.map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`).join('')}</ul></nav>`,
      `</main>`,
    ].join('');

    html = html.replace('<div id="root"></div>', `<div id="root">${seoBodyHtml}</div>`);

    if (route === '/') {
      fs.writeFileSync(baseHtmlPath, html, 'utf8');
    } else {
      const cleanRoute = route.replace(/^\/+/, '');
      const cleanHtmlFile = path.join(DIST_DIR, `${cleanRoute}.html`);
      fs.mkdirSync(path.dirname(cleanHtmlFile), { recursive: true });
      fs.writeFileSync(cleanHtmlFile, html, 'utf8');
    }
  }

  // Generate complete XML Sitemap covering every core page, 9 practice guides, 13 advocates, and all legal digests
  const sitemapEntries = routes.map((route) => {
    const loc = `${SITE_ORIGIN}${route === '/' ? '/' : route}`;
    let priority = '0.8';
    let changefreq = 'monthly';
    if (route === '/') {
      priority = '1.0';
      changefreq = 'weekly';
    } else if (route.startsWith('/specialties')) {
      priority = '0.9';
      changefreq = 'weekly';
    } else if (route === '/thought-leadership' || route === '/insights' || route === '/barristers') {
      priority = '0.9';
      changefreq = 'weekly';
    } else if (route.startsWith('/insights/') || route.startsWith('/barristers/')) {
      priority = '0.8';
      changefreq = 'monthly';
    } else if (route === '/privacy-statement') {
      priority = '0.4';
      changefreq = 'yearly';
    }
    return `  <url><loc>${escapeHtml(loc)}</loc><lastmod>${today}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
  });

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries,
    '</urlset>',
  ].join('\n');

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  console.log(`[prerender-seo] Pre-rendered ${routes.length} static routes and generated sitemap.xml.`);
}

main().catch((err) => {
  console.error('[prerender-seo] Error:', err);
  process.exit(1);
});
