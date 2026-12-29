import * as z from 'zod/v4';
import { CATEGORY_IDS, KIND_IDS } from './config.ts';

const day = z.iso.date();
const https = z.url({ protocol: /^https$/ });
const line = z.string().trim().min(1).max(400);

/** Where something was read, and the exact words that say it. The checker looks for these words again. */
const evidence = { source: z.string().min(1), quote: z.string().trim().min(6).max(400) };

export const PERIODS = ['second', 'minute', 'hour', 'day', 'week', 'month', 'year', 'once', 'total'] as const;

const base = {
  /** What is limited: "Requests", "Storage" */ metric: line,
  /** The model or product part it is about, when not the whole offer */ applies: line.optional(),
  /** Who shares it: "project", "account", "model" */ scope: line.optional(),
  /** When it resets, if stated */ resets: line.optional(),
  note: line.optional(),
};
const publishedLimit = z.strictObject({
  ...base,
  amount: z.union([z.number().nonnegative(), z.literal('unlimited')]),
  unit: line,
  /** "once" is a one-time grant; "total" is a standing cap, such as storage */ period: z.enum(PERIODS),
  ...evidence,
});
/** The provider gives no number. `seeUrl` is where a signed-in user can see theirs. */
const unpublishedLimit = z.strictObject({ ...base, unpublished: z.literal(true), seeUrl: https.optional(), ...evidence });
export const limitSchema = z.union([publishedLimit, unpublishedLimit]);

const fact = <const T extends [string, ...string[]]>(values: T) =>
  z.union([
    z.strictObject({ value: z.enum(values), note: line.optional(), ...evidence }),
    z.strictObject({ value: z.literal('unknown'), note: line.optional() }),
  ]);

const source = z.strictObject({ title: line, url: https, /** Set when the page cannot be read by the checker */ manual: line.optional() });

export const offerSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: line,
  provider: line,
  summary: line,
  categories: z.array(z.enum(CATEGORY_IDS as [string, ...string[]])).min(1),
  kind: z.enum(KIND_IDS as [string, ...string[]]),
  /** For credits and trials: how long they last */ expires: line.optional(),
  /** Something that changes soon, such as a shutdown date */ notice: z.strictObject({ text: line, ...evidence }).optional(),
  /** Limits people miss that are not numbers */ caveats: z.array(z.union([line, z.strictObject({ text: line, ...evidence })])).default([]),
  /** Search words people use for this */ keywords: z.array(line).default([]),
  signupUrl: https,
  limits: z.array(limitSchema).min(1),
  card: fact(['not-required', 'required', 'sometimes']),
  phone: fact(['not-required', 'required', 'sometimes']),
  region: z.union([z.strictObject({ text: line, ...evidence }), z.null()]),
  commercialUse: fact(['allowed', 'not-allowed', 'restricted']),
  trainsOnData: fact(['yes', 'no', 'opt-out', 'varies']),
  atLimit: fact(['stops', 'throttles', 'bills', 'depends']),
  agent: z.strictObject({ env: z.array(z.string().regex(/^[A-Z][A-Z0-9_]*$/)), docs: https, example: z.string().max(900).optional() }),
  sources: z.record(z.string(), source),
  checkedAt: day,
}).superRefine((offer, ctx) => {
  const used = new Set(evidenceOf(offer as unknown as Offer).map((e) => e.source));
  for (const key of used) if (!offer.sources[key]) ctx.addIssue({ code: 'custom', message: `source "${key}" is not listed under sources` });
  for (const key of Object.keys(offer.sources)) if (!used.has(key)) ctx.addIssue({ code: 'custom', message: `source "${key}" is never used` });
});

export const goneSchema = z.strictObject({
  id: z.string(), name: line, provider: line, /** What is true now */ text: line, keywords: z.array(line).default([]),
  /** Offer ids to look at instead */ instead: z.array(z.string()).default([]),
  title: line, url: https, quote: evidence.quote, checkedAt: day,
});

export type Limit = z.infer<typeof limitSchema>;
export type Offer = z.infer<typeof offerSchema>;
export type Gone = z.infer<typeof goneSchema>;
export interface Dataset { schema: 1; generatedAt: string; staleAfterDays: number; offers: Offer[]; gone: Gone[] }

export interface Evidence { field: string; source: string; quote: string }

/** Every quoted statement in an offer. */
export function evidenceOf(offer: Offer): Evidence[] {
  const out: Evidence[] = offer.limits.map((l) => ({ field: `limit: ${[l.applies, l.metric].filter(Boolean).join(', ')}`, source: l.source, quote: l.quote }));
  const add = (field: string, v: object | null | undefined) => {
    if (v && 'quote' in v) out.push({ field, source: (v as Evidence).source, quote: (v as Evidence).quote });
  };
  for (const c of offer.caveats) if (typeof c !== 'string') add('good to know', c);
  add('notice', offer.notice); add('card', offer.card); add('phone', offer.phone); add('region', offer.region);
  add('commercial use', offer.commercialUse); add('training on data', offer.trainsOnData); add('at the limit', offer.atLimit);
  return out;
}

export const caveatText = (c: Offer['caveats'][number]): string => (typeof c === 'string' ? c : c.text);
