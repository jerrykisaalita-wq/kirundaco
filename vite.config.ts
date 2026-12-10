import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import type { IncomingMessage, ServerResponse } from 'node:http';

function readRawBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function attachLocalApiMiddleware(middlewares: {
  use: (fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void) => void;
}) {
  const routes: Record<string, string> = {
    '/api/leads/unlock': path.resolve(__dirname, 'api/leads/unlock.ts'),
    '/api/leads/intake': path.resolve(__dirname, 'api/leads/intake.ts'),
    '/api/health': path.resolve(__dirname, 'api/health.ts'),
  };

  middlewares.use(async (req, res, next) => {
    const urlPath = (req.url || '').split('?')[0];
    const targetFile = routes[urlPath];
    if (!targetFile || !fs.existsSync(targetFile)) {
      return next();
    }

    try {
      const outDir = path.resolve(__dirname, 'node_modules/.vite/kca-api');
      fs.mkdirSync(outDir, { recursive: true });
      const outFile = path.join(outDir, `${urlPath.replace(/[^a-z0-9]/gi, '_')}.mjs`);
      await build({
        entryPoints: [targetFile],
        bundle: true,
        platform: 'node',
        format: 'esm',
        outfile: outFile,
        packages: 'external',
      });
      const mod = await import(`${pathToFileURL(outFile).href}?t=${Date.now()}`);

      const method = (req.method || 'GET').toUpperCase();
      const handler = mod[method];
      if (typeof handler !== 'function') {
        res.statusCode = 405;
        res.end(JSON.stringify({ ok: false, error: `Method ${method} not allowed` }));
        return;
      }

      const rawBody =
        method === 'GET' || method === 'HEAD' || method === 'OPTIONS'
          ? undefined
          : await readRawBody(req);
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) {
        if (typeof v === 'string') headers.set(k, v);
      }

      const webReq = new Request(`http://127.0.0.1:4173${req.url}`, {
        method,
        headers,
        body: rawBody,
      });

      const webRes: Response = await handler(webReq);
      res.statusCode = webRes.status;
      webRes.headers.forEach((value, key) => res.setHeader(key, value));
      const text = await webRes.text();
      res.end(text);
    } catch (err) {
      console.error('[local-vercel-api] Error executing handler:', err);
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: false, error: 'Local API execution error' }));
    }
  });
}

function localVercelApiPlugin(): Plugin {
  return {
    name: 'kca-local-vercel-api',
    configureServer(server) {
      attachLocalApiMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachLocalApiMiddleware(server.middlewares);
    },
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(value: string): string {
  return escapeHtml(value).replace(/"/g, '&quot;');
}

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/<\//g, '<\\/');
}

function getSitemapConfig(route: string): { changefreq: string; priority: string } {
  if (route === '/') return { changefreq: 'weekly', priority: '1.0' };
  if (
    [
      '/about-us',
      '/barristers',
      '/specialties',
      '/international',
      '/thought-leadership',
      '/contact',
    ].includes(route)
  ) {
    return { changefreq: 'weekly', priority: '0.9' };
  }
  if (route === '/apprenticeship-and-clerkship') {
    return { changefreq: 'monthly', priority: '0.7' };
  }
  if (route === '/privacy-statement') {
    return { changefreq: 'yearly', priority: '0.4' };
  }
  return { changefreq: 'monthly', priority: '0.8' };
}

function replaceMetaContent(
  html: string,
  attrName: 'name' | 'property',
  key: string,
  content: string
): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `<meta\\b[^>]*\\b${attrName}=["']${escapedKey}["'][^>]*>`,
    'i'
  );
  const replacement = `<meta ${attrName}="${key}" content="${escapeAttr(content)}" />`;
  return pattern.test(html)
    ? html.replace(pattern, replacement)
    : html.replace('</head>', `  ${replacement}\n  </head>`);
}

function replaceLinkHref(
  html: string,
  relValue: string,
  href: string,
  hreflang?: string
): string {
  const attrCheck = hreflang
    ? `<link\\b[^>]*\\brel=["']${relValue}["'][^>]*\\bhreflang=["']${hreflang}["'][^>]*>`
    : `<link\\b[^>]*\\brel=["']${relValue}["'][^>]*>`;
  const pattern = new RegExp(attrCheck, 'i');
  const replacement = hreflang
    ? `<link rel="${relValue}" hreflang="${hreflang}" href="${escapeAttr(href)}" />`
    : `<link rel="${relValue}" href="${escapeAttr(href)}" />`;
  return pattern.test(html)
    ? html.replace(pattern, replacement)
    : html.replace('</head>', `  ${replacement}\n  </head>`);
}

function seoPrerenderPlugin(): Plugin {
  return {
    name: 'kca-seo-prerender',
    apply: 'build',
    async closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) {
        return;
      }

      const outDir = path.resolve(__dirname, 'node_modules/.vite');
      fs.mkdirSync(outDir, { recursive: true });
      const seoOutFile = path.join(outDir, 'kca-seo-gen.mjs');

      await build({
        entryPoints: [path.resolve(__dirname, 'src/lib/seoSchemaGenerator.ts')],
        bundle: true,
        platform: 'node',
        format: 'esm',
        outfile: seoOutFile,
        packages: 'external',
      });

      const seoMod = await import(`${pathToFileURL(seoOutFile).href}?t=${Date.now()}`);
      const getAllIndexableRoutes: () => string[] = seoMod.getAllIndexableRoutes;
      const generateLocalizedSeoMeta = seoMod.generateLocalizedSeoMeta;
      const SITE_ORIGIN: string = seoMod.SITE_ORIGIN;

      // Snapshot original built template before writing route outputs
      const baseTemplate = fs.readFileSync(indexHtmlPath, 'utf8');
      const routes = getAllIndexableRoutes();

      for (const route of routes) {
        const meta = generateLocalizedSeoMeta(route);
        let html = baseTemplate;

        html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
        html = replaceMetaContent(html, 'name', 'description', meta.description);
        html = replaceMetaContent(html, 'name', 'keywords', meta.keywords);
        html = replaceMetaContent(
          html,
          'name',
          'robots',
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        );
        html = replaceMetaContent(html, 'property', 'og:title', meta.title);
        html = replaceMetaContent(html, 'property', 'og:description', meta.description);
        html = replaceMetaContent(html, 'property', 'og:type', meta.ogType);
        html = replaceMetaContent(html, 'property', 'og:url', meta.canonicalUrl);
        html = replaceMetaContent(html, 'property', 'og:image', meta.ogImage);
        html = replaceMetaContent(html, 'property', 'og:image:alt', meta.ogImageAlt);
        html = replaceMetaContent(html, 'name', 'twitter:card', 'summary_large_image');
        html = replaceMetaContent(html, 'name', 'twitter:title', meta.title);
        html = replaceMetaContent(html, 'name', 'twitter:description', meta.description);
        html = replaceMetaContent(html, 'name', 'twitter:image', meta.ogImage);

        html = replaceLinkHref(html, 'canonical', meta.canonicalUrl);
        html = replaceLinkHref(html, 'alternate', meta.canonicalUrl, 'en');
        html = replaceLinkHref(html, 'alternate', meta.canonicalUrl, 'x-default');

        const jsonLdTag = `<script id="kca-open-seo-jsonld" type="application/ld+json">${safeJsonLd(meta.schemaGraph)}</script>`;
        html = html.replace('</head>', `  ${jsonLdTag}\n  </head>`);

        const paragraphsHtml = (meta.bodyParagraphs as string[])
          .map((p) => `<p style="margin:0 0 14px;line-height:1.6">${escapeHtml(p)}</p>`)
          .join('');
        const linksHtml = (meta.bodyLinks as { label: string; href: string }[])
          .map(
            (l) =>
              `<li style="margin:4px 0"><a href="${escapeAttr(l.href)}" style="color:#171717;text-decoration:underline">${escapeHtml(l.label)}</a></li>`
          )
          .join('');

        const semanticFallback = `<div id="root"><main style="max-width:960px;margin:0 auto;padding:48px 24px;font-family:Georgia,serif;color:#171717"><h1 style="font-size:2rem;margin:0 0 16px">${escapeHtml(meta.heading)}</h1>${paragraphsHtml}${linksHtml ? `<nav aria-label="Directory links"><ul style="padding-left:20px;margin:16px 0 0">${linksHtml}</ul></nav>` : ''}</main></div>`;

        html = html.replace(/<div id="root"><\/div>/i, semanticFallback);

        const targetPath =
          route === '/'
            ? indexHtmlPath
            : path.join(distDir, route.replace(/^\/+/, ''), 'index.html');
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, html, 'utf8');
      }

      const lastmod = new Date().toISOString().slice(0, 10);
      const urlEntries = routes
        .map((route) => {
          const loc = `${SITE_ORIGIN}${route === '/' ? '/' : route}`;
          const { changefreq, priority } = getSitemapConfig(route);
          return `  <url><loc>${escapeHtml(loc)}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
        })
        .join('\n');

      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
      fs.writeFileSync(path.resolve(__dirname, 'public/sitemap.xml'), sitemapXml, 'utf8');
      console.log(`[seo-prerender] Prerendered ${routes.length} routes and generated sitemap.xml`);
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), localVercelApiPlugin(), seoPrerenderPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
    host: true,
    allowedHosts: true,
  },
  preview: {
    port: 4173,
    host: true,
    allowedHosts: true,
  },
});
