// Writes the rendered page into dist/index.html, so search engines and
// link previews see the text without running JavaScript.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const { render } = await import('../dist-ssr/entry-server.js');
const file = 'dist/index.html';
const html = readFileSync(file, 'utf8');
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error('No empty #root in dist/index.html');
// Fetch the opening scene alongside the page instead of after it.
const early = readdirSync('dist/assets')
  .filter(f => /^(flightScene|three\.module)-.*\.js$/.test(f))
  .map(f => `<link rel="modulepreload" crossorigin href="./assets/${f}" />`);
if (early.length !== 2) throw new Error('Opening scene files not found');
writeFileSync(
  file,
  // email_off stops Cloudflare rewriting the address, which breaks hydration.
  html
    .replace('</head>', () => `${early.join('')}</head>`)
    .replace(slot, () => `<!--email_off--><div id="root">${render()}</div><!--/email_off-->`)
);
rmSync('dist-ssr', { recursive: true });
