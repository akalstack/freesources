import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CATEGORY_IDS, type CategoryId } from '../src/core/config.ts';
import type { Offer } from '../src/core/schema.ts';
import { limitLine } from '../src/core/view.ts';
import { AgentsPage } from '../src/site/components/agents-page.tsx';
import { CategoryPage } from '../src/site/components/category-page.tsx';
import { ChecksPage } from '../src/site/components/checks-page.tsx';
import { HomePage } from '../src/site/components/home-page.tsx';
import { OfferPage } from '../src/site/components/offer-page.tsx';
import icons from '../src/site/icons.json';
import { llmsTxt } from '../src/site/lib/llms.ts';
import { dataset as data, toSite, type Site } from '../src/site/lib/site.ts';

const ctx = (now = `${data.generatedAt}T12:00:00Z`): Site => toSite(data, new Date(now));
const home = (site: Site) => renderToStaticMarkup(createElement(HomePage, { site }));
const offerPage = (o: Offer, site: Site) => renderToStaticMarkup(createElement(OfferPage, { offer: o, site }));
const category = (id: CategoryId, site: Site) => renderToStaticMarkup(createElement(CategoryPage, { site, id }));
const offer = (id: string) => data.offers.find((o) => o.id === id)!;

describe('site', () => {
  it('shows each limit with its source, the card need and the date', () => {
    const page = offerPage(offer('cloudflare-r2'), ctx());
    expect(page).toContain('<strong>10 GB</strong> <span>a month</span>');
    expect(page).toContain('https://developers.cloudflare.com/r2/pricing/');
    expect(page).toMatch(/Card<\/dt><dd><span class="[^"]*">Required/);
    expect(page).toMatch(/Checked <time dateTime="2\d{3}-/i);
    expect(page).toContain('/issues/new?title=Wrong+limit');
  });
  it('marks an old check', () => {
    const hidden = /<p class="[^"]*" data-stale="[^"]+" hidden=""><strong>This check/;
    expect(offerPage(offer('neon-free'), ctx())).toMatch(hidden);
    expect(offerPage(offer('neon-free'), ctx('2027-06-01T00:00:00Z'))).not.toMatch(hidden);
  });
  it('lists every offer once on the first page and escapes text', () => {
    const page = home(ctx());
    for (const o of data.offers) expect(page.split(`id="offer-${o.id}"`)).toHaveLength(2);
    const evil = { ...offer('neon-free'), name: '<img src=x onerror=alert(1)>' };
    expect(offerPage(evil, ctx())).not.toContain('<img src=x');
    expect(offerPage(evil, ctx())).toContain('&lt;img src=x');
    expect(home({ ...ctx(), offers: [evil] })).not.toContain('<img src=x');
    expect(home({ ...ctx(), offers: [evil] })).toContain('&lt;img src=x');
  });
  it('builds every page without leftovers', () => {
    const pages = [...data.offers.map((o) => offerPage(o, ctx())), ...CATEGORY_IDS.map((id) => category(id, ctx())), home(ctx()), renderToStaticMarkup(createElement(AgentsPage)), renderToStaticMarkup(createElement(ChecksPage, { site: ctx() }))];
    for (const page of pages) expect(page).not.toMatch(/undefined|\[object|NaN/);
  });
  it('writes llms.txt with every offer', () => {
    const text = llmsTxt(ctx());
    for (const o of data.offers) expect(text).toContain(`/o/${o.id}/`);
  });
  it('serves provider icons locally and falls back to letters', () => {
    for (const [provider, entry] of Object.entries(icons)) {
      expect(existsSync(join('src/site/public/icons', entry.file)), `missing icon for ${provider}`).toBe(true);
      expect(entry.from).toMatch(/^https:\/\//);
    }
    const page = home(ctx());
    expect(page).toContain('icons/cloudflare.webp');
    expect(page).toMatch(/aria-hidden="true">SC<\/span><div><h3 class="row-name"><a href="\/o\/samudra-inference\/">/);
    expect(page).not.toMatch(/<img[^>]+src="https?:/);
  });
  it('shows every limit and quote of an offer', () => {
    const text = (markup: string) => markup.replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|#x27);/g, (_, c) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'" })[c as string]!);
    for (const o of data.offers) {
      const page = text(offerPage(o, ctx()));
      for (const l of o.limits) for (const part of [limitLine(l), l.applies, l.note, l.quote.replace(/\*\*|`/g, '').replace(/\s*\|\s*/g, ' | ')]) if (part) expect(page, `${o.id}: ${part}`).toContain(part);
    }
  });
  it('includes social preview and touch icon assets', () => {
    expect(existsSync('src/site/public/og.png')).toBe(true);
    expect(existsSync('src/site/public/apple-touch-icon.png')).toBe(true);
    expect(existsSync('src/site/public/favicon.svg')).toBe(true);
  });
});
