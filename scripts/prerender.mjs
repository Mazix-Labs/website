// Writes every page as finished HTML, so search engines and link previews see
// the text without running JavaScript. Also writes the sitemap.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const { render, missing, PAGES, HOME } = await import('../dist-ssr/entry-server.js');
const SITE = 'https://mazix.io';
const html = readFileSync('dist/index.html', 'utf8');
const slot = '<div id="root"></div>';
for (const s of [slot, '<!--meta-->', '<html lang="en">'])
  if (!html.includes(s)) throw new Error(`Missing ${s} in dist/index.html`);

// Fetch the opening scene alongside the page instead of after it.
const early = readdirSync('dist/assets')
  .filter(f => /^(flightScene|three\.module)-.*\.js$/.test(f))
  .map(f => `<link rel="modulepreload" crossorigin href="/assets/${f}" />`);
if (early.length !== 2) throw new Error('Opening scene files not found');

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const company = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#company`,
  name: 'MAZIX',
  legalName: 'MAZIX SASU',
  url: `${SITE}/`,
  logo: `${SITE}/images/mazix-logo.png`,
  image: `${SITE}/images/mazix-share.png`,
  description: HOME.en.description,
  email: 'contact@mazix.io',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '41 Rue de Douai',
    postalCode: '75009',
    addressLocality: 'Paris',
    addressCountry: 'FR',
  },
  areaServed: 'Europe',
  knowsAbout: ['AI agents', 'AI automation', 'Custom software development', 'AI strategy'],
};

const all = [
  { path: '/', other: '/fr/', lang: 'en', ...HOME.en },
  { path: '/fr/', other: '/', lang: 'fr', ...HOME.fr },
  ...PAGES,
];
const pair = p => {
  const [en, fr] = p.lang === 'en' ? [p.path, p.other] : [p.other, p.path];
  return [
    ['en', en],
    ['fr', fr],
    ['x-default', en],
  ];
};

for (const p of all) {
  const url = SITE + p.path;
  const home = !p.h1;
  const graph = [
    company,
    home
      ? { '@type': 'WebSite', '@id': `${url}#site`, name: 'MAZIX', url, inLanguage: p.lang }
      : {
          '@type': 'WebPage',
          '@id': url,
          url,
          name: p.h1,
          description: p.description,
          inLanguage: p.lang,
          about: { '@type': 'Service', name: p.menu, provider: { '@id': `${SITE}/#company` } },
        },
  ];
  const meta = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...pair(p).map(([l, x]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${x}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="MAZIX" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${p.lang === 'fr' ? 'fr_FR' : 'en_GB'}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${SITE}/images/mazix-share.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`,
    ...(home ? early : []),
  ].join('\n    ');
  mkdirSync(`dist${p.path}`, { recursive: true });
  writeFileSync(
    `dist${p.path}index.html`,
    // email_off stops Cloudflare rewriting the address, which breaks hydration.
    html
      .replace('<html lang="en">', `<html lang="${p.lang}">`)
      .replace('<!--meta-->', () => meta)
      .replace(
        slot,
        () => `<!--email_off--><div id="root">${render(p.path)}</div><!--/email_off-->`
      )
  );
}

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${all
  .map(
    p =>
      `  <url><loc>${SITE}${p.path}</loc>${pair(p)
        .map(([l, x]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${x}"/>`)
        .join('')}</url>`
  )
  .join('\n')}
</urlset>
`
);
if (missing.size) throw new Error(`No French for: ${[...missing].join(' | ')}`);
rmSync('dist-ssr', { recursive: true });
