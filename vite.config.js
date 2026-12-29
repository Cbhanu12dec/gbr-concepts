import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { ORIGIN, notFound, pages } from './src/data/pages.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Writes services.html, about.html and so on next to index.html, plus 404.html and sitemap.xml.
function pageFiles() {
  return {
    name: 'page-files',
    apply: 'build',
    closeBundle() {
      const template = readFileSync('dist/index.html', 'utf8');
      const render = ({ title, description }, path) =>
        template
          .replace(/<title>.*?<\/title>/s, () => `<title>${esc(title)}</title>`)
          .replace(
            '<!--page-meta-->',
            () =>
              `<meta name="description" content="${esc(description)}" />` +
              (path
                ? `<link rel="canonical" href="${ORIGIN}${path}" /><meta property="og:url" content="${ORIGIN}${path}" />`
                : '<meta name="robots" content="noindex" />') +
              `<meta property="og:title" content="${esc(title)}" /><meta property="og:description" content="${esc(description)}" />`,
          );
      for (const [path, page] of Object.entries(pages))
        writeFileSync(`dist${path === '/' ? '/index' : path}.html`, render(page, path));
      writeFileSync('dist/404.html', render(notFound));
      const urls = Object.keys(pages).map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`);
      writeFileSync(
        'dist/sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({ plugins: [react(), pageFiles()] });
