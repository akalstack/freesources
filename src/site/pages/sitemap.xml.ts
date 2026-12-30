import { site, SITE } from '../lib/site.ts';

export const GET = () => {
  const pages: [path: string, date: string][] = [
    ...['', 'agents/', 'checks/', ...site.categories.map((c) => `c/${c.id}/`)].map((p): [string, string] => [p, site.updated]),
    ...site.offers.map((o): [string, string] => [`o/${o.id}/`, o.checkedAt]),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([p, d]) => `<url><loc>${SITE}/${p}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
};
