import { describe, expect, it } from 'vitest';
import { buildDataset } from '../src/core/data.ts';
import { readNeed } from '../src/core/search.ts';
import { Service } from '../src/core/service.ts';
import { limitLine, number } from '../src/core/view.ts';

const data = buildDataset();
const service = (now = `${data.generatedAt}T12:00:00Z`) => new Service(async () => ({ data, source: 'test', problem: null }), () => new Date(now));
type Brief = { id: string; card: string; commercialUse: string; checkedAt: string; stale?: string; limits: { limit: string; source: string }[] };
const find = async (need: string, rest = {}) => (await service().find({ need, limit: 25, ...rest })) as { offers: Brief[]; cardNotConfirmed?: { offers: Brief[] }; noLongerFree?: { name: string }[]; hint?: string };
const ids = (list: Brief[]) => list.map((o) => o.id);

describe('find', () => {
  it('understands "no card" and keeps unclear offers apart', async () => {
    const r = await find('free text to speech API, no card');
    expect(ids(r.offers)).toContain('gemini-api-tts');
    expect(r.offers.every((o) => o.card === 'Not needed')).toBe(true);
    expect(ids(r.offers)).not.toContain('google-cloud-text-to-speech');
    expect(ids(r.cardNotConfirmed!.offers)).toContain('elevenlabs-free');
  });
  it.each([['postgres', 'neon-free'], ['free vm', 'oracle-always-free'], ['cloudflare storage', 'cloudflare-r2'], ['error tracking', 'sentry-developer'], ['free deepseek', 'samudra-inference'], ['firebase', 'firebase-spark'], ['send email', 'resend-free']])('"%s" finds %s near the top', async (need, id) => {
    expect(ids((await find(need)).offers).slice(0, 5)).toContain(id);
  });
  it('drops non-commercial offers when asked', async () => {
    expect(ids((await find('hosting for commercial use')).offers)).not.toContain('vercel-hobby');
    expect(ids((await find('hosting')).offers)).toContain('vercel-hobby');
  });
  it('says when something is no longer free, and when nothing matches', async () => {
    expect((await find('github models')).noLongerFree?.map((g) => g.name)).toContain('GitHub Models');
    expect((await find('zzqx')).hint).toMatch(/Nothing matched/);
  });
  it('gives every limit a source', async () => {
    for (const o of (await find('ai')).offers) for (const l of o.limits) expect(l.source).toMatch(/^https:/);
  });
  it('reads a need', () => {
    expect(readNeed('database without a credit card for commercial use')).toMatchObject({ noCard: true, commercial: true, categories: ['database'] });
    expect(readNeed('text to speech').categories).toEqual(['text-to-speech']);
    expect(readNeed('non-commercial speech to text')).toMatchObject({ commercial: false, categories: ['speech-to-text'] });
  });
});

describe('get and compare', () => {
  it('says "Not published" instead of a number', async () => {
    const { offer } = (await service().get('gemini-api-tts')) as { offer: { limits: { limit: string }[] } };
    expect(offer.limits.some((l) => l.limit === 'Not published')).toBe(true);
  });
  it('warns when the check is old', async () => {
    const fresh = (await service().get('neon-free')) as { offer: Brief };
    expect(fresh.offer.stale).toBeUndefined();
    const old = (await service('2027-06-01T00:00:00Z').get('neon-free')) as { offer: Brief };
    expect(old.offer.stale).toMatch(/154 days ago/);
  });
  it('offers close names and never invents one', async () => {
    expect(await service().get('no such thing zzqx')).toMatchObject({ found: false });
    expect(await service().get('Neon Free')).toMatchObject({ found: true });
    expect(await service().get('github-models')).toMatchObject({ found: false, noLongerFree: [{ name: 'GitHub Models' }] });
  });
  it('compares offers and names the missing ones', async () => {
    const r = (await service().compare(['neon-free', 'supabase-free', 'zzqx'])) as { offers: Brief[]; notFound: { asked: string }[] };
    expect(ids(r.offers)).toEqual(['neon-free', 'supabase-free']);
    expect(r.notFound[0]!.asked).toBe('zzqx');
  });
});

it('writes limits in plain words', () => {
  expect(number(2_500_000)).toBe('2.5 million');
  expect(number(1_234_567)).toBe('1,234,567');
  expect(limitLine({ metric: 'Credit', amount: 300, unit: 'USD', period: 'once', source: 's', quote: '$300 credit' })).toBe('$300 one time');
});
