import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { checkLimits, fetchAll, reportMarkdown, staleOffers, type Page } from '../src/checker/check.ts';
import { hasQuote, toText } from '../src/checker/page.ts';
import { readData } from '../src/core/data.ts';

const { offers } = readData();
const offer = offers.find((o) => o.id === 'resend-free')!;
const page = (text: string): Page => ({ ok: true, text, detail: '' });
const allQuotes = Object.values(offer).length && [...offer.limits.map((l) => l.quote), ...[offer.atLimit, offer.card].flatMap((f) => ('quote' in f ? [f.quote] : []))].join('\n');

describe('quotes', () => {
  it('ignores markup, case, spacing and dashes', () => {
    const html = toText('<table><tr><td><b>Free</b> tier</td><td>1,000&nbsp;requests&#8211;per day</td></tr></table>', 'text/html');
    expect(hasQuote(html, 'free tier 1,000 requests-per day')).toBe(true);
    expect(hasQuote('| **Free** | `1,000` [requests](/x) |', 'Free 1,000 requests')).toBe(true);
  });
  it('joins a heading to the value close below it', () => {
    const doc = `model-a Try it | Input price | Free of charge ${'x '.repeat(800)} model-b Try it | Input price | Not available`;
    expect(hasQuote(doc, 'model-a … Input price | Free of charge')).toBe(true);
    expect(hasQuote(doc, 'model-b … Input price | Free of charge')).toBe(false);
  });
  it('never ignores a changed number', () => {
    expect(hasQuote('1,500 requests per day', '1,000 requests per day')).toBe(false);
    expect(hasQuote('100 requests per minute', '100 requests per day')).toBe(false);
  });
});

describe('checker', () => {
  it('passes when the words are there and flags them when they change', async () => {
    expect((await checkLimits([offer], [], async () => page(allQuotes as string))).every((f) => f.verdict === 'ok')).toBe(true);
    const findings = await checkLimits([offer], [], async () => page((allQuotes as string).replace(/3,000/g, '1,000')));
    expect(findings.some((f) => f.verdict === 'changed' && f.quote.includes('3,000'))).toBe(true);
  });

  it('keeps a page that did not open apart from a changed limit', async () => {
    const findings = await checkLimits([offer], [], async () => ({ ok: false, text: '', detail: 'HTTP 403' }));
    expect(new Set(findings.map((f) => f.verdict))).toEqual(new Set(['unreachable']));
    expect(reportMarkdown(findings, [], new Date())).toContain('HTTP 403');
  });

  it('changes no data', async () => {
    const read = () => readdirSync('data/offers').map((f) => readFileSync(`data/offers/${f}`, 'utf8')).join('');
    const before = read();
    const copy = structuredClone(offer);
    await checkLimits([offer], [], async () => page('Now 5 emails a day'));
    expect(offer).toEqual(copy);
    expect(read()).toBe(before);
  });

  it('opens each page once', async () => {
    const fetcher = vi.fn(async () => page('x'));
    await fetchAll(['https://a.example/1', 'https://a.example/1', 'https://b.example/2'], fetcher);
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it('finds stale offers', () => {
    const item = { id: 'x', name: 'X', checkedAt: '2026-01-01' };
    expect(staleOffers([item], 45, new Date('2026-02-15T12:00:00Z'))).toEqual([]);
    expect(staleOffers([item], 45, new Date('2026-02-16T12:00:00Z'))).toHaveLength(1);
  });
});
