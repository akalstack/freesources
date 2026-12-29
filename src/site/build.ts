import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { build } from 'esbuild';
import { CATEGORIES, CATEGORY_IDS } from '../core/config.ts';
import { buildDataset } from '../core/data.ts';
import { HEADERS } from './headers.ts';
import { agents, category, checks, home, llmsTxt, notFound, offerPage, SITE, type Context } from './pages.ts';

const OUT = 'site-dist';
const FONTS = 'node_modules/@fontsource-variable/plus-jakarta-sans/files';
const data = buildDataset();

const write = (path: string, text: string) => {
  mkdirSync(dirname(join(OUT, path)), { recursive: true });
  writeFileSync(join(OUT, path), text);
};

rmSync(OUT, { recursive: true, force: true });
const scripts = ['browse', 'setup', 'stale'];
await build({ entryPoints: scripts.map((s) => `src/site/client/${s}.ts`), outdir: join(OUT, 'assets'), bundle: true, minify: true, format: 'esm', target: 'es2022', logLevel: 'warning' });
await build({ entryPoints: ['src/site/style.css'], outdir: join(OUT, 'assets'), minify: true, bundle: true, external: ['*.woff2'], logLevel: 'warning' });
cpSync(join(FONTS, 'plus-jakarta-sans-latin-wght-normal.woff2'), join(OUT, 'assets/jakarta-latin.woff2'));
cpSync(join(FONTS, 'plus-jakarta-sans-latin-ext-wght-normal.woff2'), join(OUT, 'assets/jakarta-latin-ext.woff2'));

const version = createHash('sha256').update([...scripts.map((s) => `${s}.js`), 'style.css'].map((f) => readFileSync(join(OUT, 'assets', f), 'utf8')).join()).digest('hex').slice(0, 10);
const categories = CATEGORY_IDS.map((id) => ({ id, label: CATEGORIES[id], count: data.offers.filter((o) => o.categories.includes(id)).length })).filter((c) => c.count);
const ctx: Context = { offers: data.offers, gone: data.gone, categories, updated: data.generatedAt, now: new Date(), version };

write('index.html', home(ctx));
write('agents/index.html', agents(ctx));
write('checks/index.html', checks(ctx));
write('404.html', notFound(ctx));
for (const c of categories) write(`c/${c.id}/index.html`, category(c.id, ctx));
for (const o of data.offers) {
  write(`o/${o.id}/index.html`, offerPage(o, ctx));
  write(`data/offers/${o.id}.json`, `${JSON.stringify(o, null, 2)}\n`);
}
write('data/offers.json', JSON.stringify(data));
write('llms.txt', llmsTxt(ctx));
write('favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>.g{fill:none;stroke:#0b6b57;stroke-width:2.5}.f{fill:#0b6b57}@media(prefers-color-scheme:dark){.g{stroke:#66d6b8}.f{fill:#66d6b8}}</style><path class="f" d="M6.7 14h18.6l-1.5 13.2A2 2 0 0 1 21.8 29H10.2a2 2 0 0 1-2-1.8z"/><path class="g" d="M5 3h22l-2.8 24.4A2 2 0 0 1 22.2 29H9.8a2 2 0 0 1-2-1.6z"/><path d="M3 14h26" stroke="#f5a524" stroke-width="3" stroke-linecap="round"/></svg>');
const pages: [string, string][] = [['', data.generatedAt], ['agents/', data.generatedAt], ['checks/', data.generatedAt], ...categories.map((c): [string, string] => [`c/${c.id}/`, data.generatedAt]), ...data.offers.map((o): [string, string] => [`o/${o.id}/`, o.checkedAt])];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([p, d]) => `<url><loc>${SITE}/${p}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write('_headers', Object.entries(HEADERS).map(([path, headers]) => `${path}\n${Object.entries(headers).map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n`).join('\n'));
console.log(`Built ${pages.length} pages for ${data.offers.length} offers in ${OUT}/`);
