import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CATEGORIES, CATEGORY_IDS } from '../src/core/config.ts';
import { buildDataset } from '../src/core/data.ts';
import icons from '../src/site/icons.json';
import { category, home, llmsTxt, offerPage, type Context } from '../src/site/pages.ts';

const data = buildDataset();
const ctx = (now = `${data.generatedAt}T12:00:00Z`): Context => ({ offers: data.offers, gone: data.gone, updated: data.generatedAt, now: new Date(now), version: 'x', categories: CATEGORY_IDS.map((id) => ({ id, label: CATEGORIES[id], count: data.offers.filter((o) => o.categories.includes(id)).length })) });
const offer = (id: string) => data.offers.find((o) => o.id === id)!;

describe('site', () => {
  it('shows each limit with its source, the card need and the date', () => {
    const page = offerPage(offer('cloudflare-r2'), ctx());
    expect(page).toContain('10 GB a month');
    expect(page).toContain('https://developers.cloudflare.com/r2/pricing/');
    expect(page).toContain('Card required');
    expect(page).toMatch(/Checked <time datetime="2\d{3}-/);
    expect(page).toContain('/issues/new?title=Wrong+limit');
  });
  it('marks an old check', () => {
    const hidden = /<p class="notice" data-stale="[^"]+" hidden>/;
    expect(offerPage(offer('neon-free'), ctx())).toMatch(hidden);
    expect(offerPage(offer('neon-free'), ctx('2027-06-01T00:00:00Z'))).not.toMatch(hidden);
  });
  it('lists every offer once on the first page and escapes text', () => {
    const page = home(ctx());
    for (const o of data.offers) expect(page.split(`id="offer-${o.id}"`)).toHaveLength(2);
    const evil = { ...offer('neon-free'), name: '<img src=x onerror=alert(1)>' };
    expect(offerPage(evil, ctx())).not.toContain('<img src=x');
    expect(offerPage(evil, ctx())).toContain('&#60;img src=x');
    expect(home({ ...ctx(), offers: [evil] })).not.toContain('<img src=x');
    expect(home({ ...ctx(), offers: [evil] })).toContain('&#60;img src=x');
  });
  it('builds every page without leftovers', () => {
    const pages = [...data.offers.map((o) => offerPage(o, ctx())), ...CATEGORY_IDS.map((id) => category(id, ctx()))];
    for (const page of pages) expect(page).not.toMatch(/undefined|\[object|NaN/);
  });
  it('writes llms.txt with every offer', () => {
    const text = llmsTxt(ctx());
    for (const o of data.offers) expect(text).toContain(`/o/${o.id}/`);
  });
  it('serves provider icons locally and falls back to letters', () => {
    for (const [provider, entry] of Object.entries(icons)) {
      expect(existsSync(join('src/site/static/icons', entry.file)), `missing icon for ${provider}`).toBe(true);
      expect(entry.from).toMatch(/^https:\/\//);
    }
    const page = home(ctx());
    expect(page).toContain('icons/cloudflare.webp');
    expect(page).toContain('class="logo letters" aria-hidden="true"');
    expect(page).not.toMatch(/<img[^>]+src="https?:/);
    expect(page).toContain('<symbol id="i-search"');
  });
  it('includes social preview and touch icon assets', () => {
    expect(existsSync('src/site/static/og.png')).toBe(true);
    expect(existsSync('src/site/static/apple-touch-icon.png')).toBe(true);
    expect(existsSync('src/site/static/favicon.svg')).toBe(true);
  });
});
