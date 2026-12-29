import { evidenceOf, type Gone, type Offer } from '../core/schema.ts';
import { ageInDays } from '../core/stale.ts';
import { findQuote, normalise, toText } from './page.ts';

export type Verdict = 'ok' | 'changed' | 'unreachable' | 'manual';
export interface Finding { id: string; name: string; field: string; url: string; quote: string; verdict: Verdict; detail: string }
export interface Page { ok: boolean; text: string; detail: string }
export type Fetcher = (url: string) => Promise<Page>;

const AGENT = 'freesources-checker';
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Fetches one page as text. Tries Markdown first, because many docs serve it, then plain HTML. */
export async function fetchPage(url: string, tries = 2, timeoutMs = 15_000): Promise<Page> {
  let detail = '';
  for (let i = 0; i < tries; i++) {
    if (i) await sleep(1500 * i);
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs),
        headers: { accept: i % 2 ? 'text/html,*/*' : 'text/markdown,text/html;q=0.9,*/*;q=0.5', 'accept-language': 'en-US,en;q=0.9', 'user-agent': `Mozilla/5.0 (compatible; ${AGENT})` },
      });
      const body = await res.text();
      if (res.ok) {
        const text = toText(body, res.headers.get('content-type') ?? '');
        if (text.trim().length > 200) return { ok: true, text, detail: '' };
        detail = 'the page has almost no text';
      } else {
        detail = `HTTP ${res.status}`;
        if (res.status === 404 || res.status === 410) break;
      }
    } catch (error) {
      detail = (error as Error).name === 'TimeoutError' ? 'timed out' : ((error as Error).cause as Error | undefined)?.message ?? (error as Error).message;
    }
  }
  return { ok: false, text: '', detail };
}

/** Fetches every URL once. Hosts run side by side, with at most `perHost` requests to the same host. */
export async function fetchAll(urls: string[], fetcher: Fetcher = fetchPage, perHost = 3): Promise<Map<string, Page>> {
  const hosts = new Map<string, string[]>();
  for (const url of new Set(urls)) {
    const host = new URL(url).host;
    hosts.set(host, [...(hosts.get(host) ?? []), url]);
  }
  const pages = new Map<string, Page>();
  await Promise.all([...hosts.values()].flatMap((queue) => Array.from({ length: Math.min(perHost, queue.length) }, async () => {
    for (let url = queue.shift(); url; url = queue.shift()) pages.set(url, await fetcher(url));
  })));
  return pages;
}

interface Claim { id: string; name: string; field: string; url: string; quote: string; manual?: string | undefined }
function claims(offers: Offer[], gone: Gone[]): Claim[] {
  return [
    ...offers.flatMap((o) => evidenceOf(o).map((e) => ({ id: o.id, name: o.name, field: e.field, url: o.sources[e.source]!.url, quote: e.quote, manual: o.sources[e.source]!.manual }))),
    ...gone.map((g) => ({ id: g.id, name: g.name, field: 'no longer free', url: g.url, quote: g.quote })),
  ];
}

/**
 * Looks for every stored quote on its official page. It only reports: a changed page needs a person
 * to read it, because the checker cannot know what the new number means.
 */
export async function checkLimits(offers: Offer[], gone: Gone[], fetcher: Fetcher = fetchPage): Promise<Finding[]> {
  const all = claims(offers, gone);
  const pages = await fetchAll(all.filter((c) => !c.manual).map((c) => c.url), fetcher);
  const plain = new Map([...pages].map(([url, page]) => [url, normalise(page.text)]));
  return all.map(({ manual, ...c }) => {
    if (manual) return { ...c, verdict: 'manual', detail: manual };
    const page = pages.get(c.url)!;
    if (!page.ok) return { ...c, verdict: 'unreachable', detail: page.detail };
    return findQuote(plain.get(c.url)!, c.quote)
      ? { ...c, verdict: 'ok', detail: '' }
      : { ...c, verdict: 'changed', detail: 'the words we read are no longer on the page' };
  });
}

export interface StaleOffer { id: string; name: string; checkedAt: string; days: number }
export const staleOffers = (items: { id: string; name: string; checkedAt: string }[], maxDays: number, now: Date): StaleOffer[] =>
  items.map((o) => ({ id: o.id, name: o.name, checkedAt: o.checkedAt, days: ageInDays(o.checkedAt, now) })).filter((o) => o.days > maxDays);

export function reportMarkdown(findings: Finding[], stale: StaleOffer[], now: Date): string {
  const count = (v: Verdict) => findings.filter((f) => f.verdict === v).length;
  const out = [`Checked ${findings.length} statements on ${now.toISOString().slice(0, 10)}: ${count('ok')} still there, ${count('changed')} changed or gone, ${count('unreachable')} on pages that did not open, ${count('manual')} to read by hand.`, '', 'The checker never edits a limit. Read the official page, then update the offer file.'];
  const section = (title: string, verdict: Verdict) => {
    const rows = findings.filter((f) => f.verdict === verdict);
    if (!rows.length) return;
    out.push('', `## ${title}`);
    for (const id of new Set(rows.map((r) => r.id))) {
      const mine = rows.filter((r) => r.id === id);
      out.push('', `### ${mine[0]!.name} (\`${id}\`)`);
      for (const r of mine) out.push(`- **${r.field}**: ${r.detail}. ${r.url}\n  > ${r.quote.replace(/\s+/g, ' ')}`);
    }
  };
  section('Changed or gone', 'changed');
  section('Pages that did not open', 'unreachable');
  section('Read by hand', 'manual');
  if (stale.length) out.push('', '## Stale', '', ...stale.map((s) => `- ${s.name} (\`${s.id}\`): last checked ${s.checkedAt}, ${s.days} days ago`));
  return `${out.join('\n')}\n`;
}
