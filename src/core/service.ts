import { CATEGORIES, KINDS, PROJECT, type CategoryId, type KindId } from './config.ts';
import { caveatText, type Dataset, type Gone, type Offer } from './schema.ts';
import { readNeed, search, toEntry } from './search.ts';
import { loadData, type Loaded } from './source.ts';
import { ageInDays, isStale } from './stale.ts';
import { factText, headline, limitLine } from './view.ts';

export interface FindOptions { need?: string | undefined; category?: string | undefined; kind?: string | undefined; noCard?: boolean | undefined; commercialUse?: boolean | undefined; limit?: number | undefined }
type Json = Record<string, unknown>;

export const RULES = 'Tell the user the limit, its source URL and the checked date. If "stale" is set or a limit is "Not published", say so and open the source before relying on it. Never fill in a missing number.';

export class Service {
  constructor(private readonly load: () => Promise<Loaded> = loadData, private readonly now: () => Date = () => new Date()) {}

  async find(options: FindOptions): Promise<Json> {
    const { data, problem } = await this.load();
    const query = options.need?.trim() ?? '';
    const need = readNeed(query);
    const noCard = options.noCard || need.noCard;
    const commercial = options.commercialUse || need.commercial;
    const byId = new Map(data.offers.map((o) => [o.id, o]));
    const matches = search(data.offers.map(toEntry), query).map((r) => byId.get(r.id)!)
      .filter((o) => (!options.category || o.categories.includes(options.category)) && (!options.kind || o.kind === options.kind))
      .filter((o) => !commercial || !['not-allowed', 'restricted'].includes(o.commercialUse.value))
      .filter((o) => !noCard || o.card.value !== 'required');
    const sure = noCard ? matches.filter((o) => o.card.value === 'not-required') : matches;
    const unsure = noCard ? matches.filter((o) => o.card.value !== 'not-required') : [];
    const limit = options.limit ?? 6;
    const gone = query ? this.goneFor(data, query) : [];
    return {
      count: sure.length,
      offers: sure.slice(0, limit).map((o) => this.brief(o, data)),
      ...(unsure.length ? { cardNotConfirmed: { note: 'These also match, but the provider does not state that no card is needed.', offers: unsure.slice(0, Math.max(3, limit - sure.length)).map((o) => this.brief(o, data)) } } : {}),
      ...(commercial ? { commercialNote: 'Offers that forbid or restrict commercial use were left out. "No limit found" means we found no rule, so check the terms.' } : {}),
      ...(gone.length ? { noLongerFree: gone } : {}),
      ...(!matches.length ? { hint: `Nothing matched. Try fewer words, or one of these categories: ${Object.keys(CATEGORIES).join(', ')}` } : {}),
      rules: RULES,
      ...(problem ? { problem } : {}),
    };
  }

  async get(id: string): Promise<Json> {
    const { data, problem } = await this.load();
    const found = this.resolve(data, id);
    if (!found.offer) return { found: false, ...found.other, ...(problem ? { problem } : {}) };
    return { found: true, offer: this.full(found.offer, data), rules: RULES, ...(problem ? { problem } : {}) };
  }

  async compare(ids: string[]): Promise<Json> {
    const { data, problem } = await this.load();
    const offers: Json[] = [];
    const notFound: Json[] = [];
    for (const id of new Set(ids)) {
      const r = this.resolve(data, id);
      if (!r.offer) notFound.push({ asked: id, ...r.other });
      else if (!offers.some((o) => o.id === r.offer!.id)) {
        const { agent: _agent, categories: _categories, ...rest } = this.full(r.offer, data);
        offers.push(rest);
      }
    }
    return { offers, ...(notFound.length ? { notFound } : {}), rules: `${RULES} Limits with different units or periods are not directly comparable; say so instead of converting by guess.`, ...(problem ? { problem } : {}) };
  }

  async categories(): Promise<Json> {
    const { data } = await this.load();
    return { offers: data.offers.length, updated: data.generatedAt, categories: Object.entries(CATEGORIES).map(([id, name]) => ({ id, name, offers: data.offers.filter((o) => o.categories.includes(id as CategoryId)).length })), kinds: KINDS };
  }

  private resolve(data: Dataset, asked: string): { offer?: Offer; other?: Json } {
    const key = asked.trim().toLowerCase();
    const exact = data.offers.find((o) => o.id === key || o.name.toLowerCase() === key);
    if (exact) return { offer: exact };
    const gone = data.gone.find((g) => g.id === key || g.name.toLowerCase() === key);
    if (gone) return { other: { noLongerFree: [viewGone(gone)] } };
    const matches = search(data.offers.map(toEntry), asked).slice(0, 6);
    // One match counts as the answer only when the name itself was asked for.
    const only = matches.length === 1 ? data.offers.find((o) => o.id === matches[0]!.id)! : undefined;
    if (only && key.split(/\s+/).every((w) => `${only.name} ${only.provider} ${only.id}`.toLowerCase().includes(w))) return { offer: only };
    const old = this.goneFor(data, asked);
    return { other: { message: matches.length ? 'More than one offer is close. Pick an id.' : 'No offer has that name. It may still exist: check the provider\'s own site.', didYouMean: matches.map((m) => ({ id: m.id, name: data.offers.find((o) => o.id === m.id)!.name })), ...(old.length ? { noLongerFree: old } : {}) } };
  }

  private goneFor(data: Dataset, query: string): Json[] {
    const entries = data.gone.map((g) => ({ id: g.id, name: g.name, provider: g.provider, summary: '', categories: [], keywords: g.keywords, metrics: '', kind: '' }));
    const hits = search(entries, query).filter((r) => r.score >= 4);
    return hits.slice(0, 3).map((r) => viewGone(data.gone.find((g) => g.id === r.id)!));
  }

  private checked(o: Offer, data: Dataset): Json {
    const now = this.now();
    if (!isStale(o.checkedAt, data.staleAfterDays, now)) return { checkedAt: o.checkedAt };
    return { checkedAt: o.checkedAt, stale: `Last checked ${ageInDays(o.checkedAt, now)} days ago. The limits may have changed, so open the source first.` };
  }

  private brief(o: Offer, data: Dataset): Json {
    const top = headline(o);
    return {
      id: o.id, name: o.name, provider: o.provider, summary: o.summary, kind: KINDS[o.kind as KindId], ...(o.expires ? { expires: o.expires } : {}),
      limits: top.map((l) => ({ what: [l.metric, l.applies].filter(Boolean).join(', '), limit: limitLine(l), source: o.sources[l.source]!.url })),
      moreLimits: o.limits.length - top.length,
      card: factText(o, 'card'), commercialUse: factText(o, 'commercialUse'), atLimit: factText(o, 'atLimit'),
      ...(o.notice ? { notice: o.notice.text } : {}), ...this.checked(o, data), page: `${PROJECT.siteUrl}/o/${o.id}/`,
    };
  }

  private full(o: Offer, data: Dataset): Json {
    const url = (key: string) => o.sources[key]!.url;
    const fact = (key: 'card' | 'phone' | 'commercialUse' | 'trainsOnData' | 'atLimit') => {
      const f = o[key];
      return { answer: factText(o, key), ...(f.note ? { note: f.note } : {}), ...('quote' in f ? { source: url(f.source) } : {}) };
    };
    return {
      id: o.id, name: o.name, provider: o.provider, summary: o.summary, categories: o.categories, kind: KINDS[o.kind as KindId],
      ...(o.expires ? { expires: o.expires } : {}), ...(o.notice ? { notice: { text: o.notice.text, source: url(o.notice.source) } } : {}),
      limits: o.limits.map((l) => ({
        what: l.metric, ...(l.applies ? { appliesTo: l.applies } : {}), limit: limitLine(l), ...(l.scope ? { sharedBy: l.scope } : {}), ...(l.resets ? { resets: l.resets } : {}), ...(l.note ? { note: l.note } : {}),
        ...('unpublished' in l && l.seeUrl ? { seeYourLimit: l.seeUrl } : {}), source: url(l.source), officialWords: l.quote,
      })),
      card: fact('card'), phone: fact('phone'), ...(o.region ? { region: { text: o.region.text, source: url(o.region.source) } } : {}),
      commercialUse: fact('commercialUse'), trainsOnYourData: fact('trainsOnData'), atTheLimit: fact('atLimit'),
      ...(o.caveats.length ? { goodToKnow: o.caveats.map(caveatText) } : {}),
      signup: o.signupUrl, agent: { environment: o.agent.env, docs: o.agent.docs, ...(o.agent.example ? { example: o.agent.example } : {}) },
      ...this.checked(o, data), page: `${PROJECT.siteUrl}/o/${o.id}/`,
    };
  }
}

const viewGone = (g: Gone): Json => ({ name: g.name, now: g.text, source: g.url, checkedAt: g.checkedAt, tryInstead: g.instead });
