import path from "path";
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { cloudflare } from "@cloudflare/vite-plugin";
import { ALL_ROUTES } from "./src/utils/router";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function inlineCssPlugin() {
  return {
    name: 'inline-css',
    apply: 'build' as const,
    enforce: 'post' as const,
    transformIndexHtml(html: string, ctx: any) {
      if (!ctx.bundle) return html;
      let inlinedHtml = html;
      for (const [fileName, file] of Object.entries(ctx.bundle)) {
        if (fileName.endsWith('.css') && !fileName.includes('lenis') && (file as any).type === 'asset' && typeof (file as any).source === 'string') {
          const regex = new RegExp(`<link[^>]+href="[^"]*${fileName}"[^>]*>`, 'g');
          inlinedHtml = inlinedHtml.replace(regex, `<style id="critical-styles">${(file as any).source}</style>`);
        }
      }
      return inlinedHtml;
    },
  };
}

// Assets use 404-page handling (real 404 status), so each client route needs its own
// HTML file: copy the built index.html to /<route>.html with route-specific SEO tags.
function routePagesPlugin() {
  return {
    name: 'route-pages',
    enforce: 'pre' as const, // must run before the Cloudflare plugin's 404 handling in dev
    // dev: serve the SPA shell for client routes (build writes real files instead)
    configureServer(server: { middlewares: { use: (fn: (req: { url?: string; originalUrl?: string }, res: unknown, next: () => void) => void) => void } }) {
      server.middlewares.use((req, _res, next) => {
        const [pathname, query] = (req.url ?? '').split('?');
        const route = pathname.replace(/\/+$/, '');
        if (route && route !== '/' && route in ALL_ROUTES) req.url = req.originalUrl = '/' + (query ? `?${query}` : '');
        next();
      });
    },
    writeBundle(options: { dir?: string }, bundle: Record<string, unknown>) {
      if (!options.dir || !('index.html' in bundle)) return;
      const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
      // Crawlers that skip JS (Bing, AI bots) get real links to every page in the <noscript> fallback.
      const nav = '<ul>\n' + Object.entries(ALL_ROUTES)
        .map(([route, { title, label }]) => `            <li><a href="${route}">${esc(label ?? title.split(' | ')[0])}</a></li>`)
        .join('\n') + '\n          </ul>';
      const indexFile = path.join(options.dir, 'index.html');
      const base = readFileSync(indexFile, 'utf8').replace('<!--seo-nav-->', nav);
      writeFileSync(indexFile, base);
      for (const [route, { title, description }] of Object.entries(ALL_ROUTES)) {
        if (route === '/') continue;
        const safeTitle = title.replace(/&/g, '&amp;');
        const url = `https://valliancestudio.com${route}`;
        const html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, `$1${safeTitle}`)
          .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, (m, p1) =>
            description ? `${p1}${description.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}` : m
          )
          // route-specific heading + intro in the <noscript> fallback (the first <h1> in the shell)
          .replace(/<h1>[^<]*<\/h1>(\s*)<p>[^<]*<\/p>/, (_m, gap) =>
            `<h1>${esc(title.split(' | ')[0])}</h1>${gap}<p>${esc(description)}</p>`
          );
        // /pricing.html is served at /pricing with no trailing-slash redirect
        const file = path.join(options.dir, `${route.slice(1)}.html`);
        mkdirSync(path.dirname(file), { recursive: true });
        writeFileSync(file, html);
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [routePagesPlugin(), react(), tailwindcss(), inlineCssPlugin(), cloudflare()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('scheduler')) {
              return 'vendor-react';
            }
            if (id.includes('framer-motion') || id.includes('motion')) {
              return 'vendor-motion';
            }
            if (id.includes('lucide-react') || id.includes('clsx') || id.includes('tailwind-merge')) {
              return 'vendor-ui';
            }
            if (id.includes('lenis')) {
              return 'vendor-lenis';
            }
          }
        },
      },
    },
  },
});