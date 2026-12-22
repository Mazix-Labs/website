// Writes the rendered page into dist/index.html, so search engines and
// link previews see the text without running JavaScript.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const { render } = await import('../dist-ssr/entry-server.js');
const file = 'dist/index.html';
const html = readFileSync(file, 'utf8');
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error('No empty #root in dist/index.html');
writeFileSync(
  file,
  html.replace(slot, () => `<div id="root">${render()}</div>`)
);
rmSync('dist-ssr', { recursive: true });
