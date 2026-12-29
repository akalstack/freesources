import { describe, expect, it } from 'vitest';
import { readData } from '../src/core/data.ts';
import { offerSchema } from '../src/core/schema.ts';

const { offers, gone } = readData();

describe('data', () => {
  it('has the offers we promise', () => {
    expect(offers.length).toBeGreaterThanOrEqual(40);
    const ids = offers.map((o) => o.id);
    for (const id of ['google-cloud-free-tier', 'google-cloud-free-trial', 'google-ai-plan-cloud-credits', 'google-antigravity', 'gemini-api-tts', 'gemini-api-live', 'cloudflare-workers-ai', 'cloudflare-r2', 'github-actions', 'vercel-hobby', 'netlify-free', 'neon-free', 'sentry-developer', 'posthog-free', 'grafana-cloud-free', 'firebase-spark', 'oracle-always-free', 'samudra-inference']) expect(ids).toContain(id);
  });

  it('gives trials an end or says how they work', () => {
    for (const o of offers) if (o.kind === 'trial-credit') expect(o.limits.some((l) => !('unpublished' in l) && l.period === 'once'), o.id).toBe(true);
  });

  it('puts the number of a limit in its quote, unless a note explains it', () => {
    // Zero prices, "unlimited" and yearly or derived amounts are stated in words.
    const missing = offers.flatMap((o) => o.limits.flatMap((l) => {
      if ('unpublished' in l || typeof l.amount !== 'number' || l.amount === 0) return [];
      const forms = [l.amount, l.amount / 1e3, l.amount / 1e6, l.amount / 1e9].flatMap((n) => [String(n), n.toLocaleString('en-US')]);
      const words = { one: '1', two: '2' };
      const numbers = l.quote.replace(/\b(one|two)\b/gi, (w) => words[w.toLowerCase() as 'one' | 'two']).replace(/(\d),(?=\d{3})/g, '$1').match(/\d+(\.\d+)?/g) ?? [];
      return numbers.some((n) => forms.some((f) => Number(f.replace(/,/g, '')) === Number(n))) || l.note ? [] : [`${o.id}: ${l.metric} ${l.amount} <- ${l.quote}`];
    }));
    expect(missing).toEqual([]);
  });

  it('sources every caveat that has a number', () => {
    const loose = offers.flatMap((o) => o.caveats.filter((c) => typeof c === 'string' && /\d/.test(c.replace(/\b(Gemini|GLM|Kimi) [\d.]+|300 credits by/g, ''))).map((c) => `${o.id}: ${String(c)}`));
    expect(loose).toEqual([]);
  });

  it('does not list one offer as both free and ended', () => {
    const ids = new Set(offers.map((o) => o.id));
    for (const g of gone) expect(ids.has(g.id)).toBe(false);
  });

  it('refuses a limit without a source, and a source nobody uses', () => {
    const base = structuredClone(offers[0]!);
    const { source: _s, ...noSource } = base.limits[0]!;
    expect(offerSchema.safeParse({ ...base, limits: [noSource] }).success).toBe(false);
    expect(offerSchema.safeParse({ ...base, sources: { ...base.sources, extra: { title: 'x', url: 'https://example.com' } } }).success).toBe(false);
  });
});
