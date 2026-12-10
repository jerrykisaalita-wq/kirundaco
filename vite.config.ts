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

      const rawBody = method === 'GET' || method === 'HEAD' || method === 'OPTIONS' ? undefined : await readRawBody(req);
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

export default defineConfig({
  base: process.env.VERCEL ? '/' : './',
  plugins: [react(), localVercelApiPlugin()],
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
