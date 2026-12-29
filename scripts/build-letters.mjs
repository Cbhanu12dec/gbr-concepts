// Packs staff/letters.html with its font and pictures into netlify/letters-page.js.
// The login function serves that text itself, so no letter file is ever public.
import { readFileSync, writeFileSync } from 'node:fs';
const uri = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const html = readFileSync('staff/letters.html', 'utf8')
  .replace('{{FONT}}', uri('src/assets/archivo.woff2', 'font/woff2'))
  .replace('{{TINOS400}}', uri('staff/tinos-400.woff2', 'font/woff2'))
  .replace('{{TINOS700}}', uri('staff/tinos-700.woff2', 'font/woff2'))
  .replace('{{CARLITO400}}', uri('staff/carlito-400.woff2', 'font/woff2'))
  .replace('{{CARLITO700}}', uri('staff/carlito-700.woff2', 'font/woff2'))
  .replaceAll('{{LOGO}}', uri('src/assets/logo.svg', 'image/svg+xml'))
  .replace('{{MARK}}', uri('staff/mark.png', 'image/png'));
writeFileSync('netlify/letters-page.js', `// Made by "npm run letters". Edit staff/letters.html instead.\nexport default ${JSON.stringify(html)};\n`);
if (process.argv[2]) writeFileSync(process.argv[2], html);
