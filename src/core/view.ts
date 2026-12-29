import type { Limit, Offer } from './schema.ts';

const PERIOD: Record<string, string> = { second: 'a second', minute: 'a minute', hour: 'an hour', day: 'a day', week: 'a week', month: 'a month', year: 'a year', once: 'one time', total: '' };
const CURRENCY: Record<string, string> = { USD: '$', EUR: '€' };

export function number(n: number): string {
  for (const [size, name] of [[1e9, 'billion'], [1e6, 'million']] as const) {
    if (n >= size && Number.isInteger((n / size) * 1000)) return `${(n / size).toLocaleString('en-US', { maximumFractionDigits: 3 })} ${name}`;
  }
  return n.toLocaleString('en-US', { maximumFractionDigits: 3 });
}

export interface LimitText { amount: string; per: string }

/** "1 million requests" + "a month". An unpublished limit says so instead of showing a guess. */
export function limitText(l: Limit): LimitText {
  if ('unpublished' in l) return { amount: 'Not published', per: '' };
  const per = PERIOD[l.period]!;
  if (l.unit in CURRENCY) return l.amount === 0 ? { amount: 'Free', per: '' } : { amount: `${CURRENCY[l.unit]}${l.amount.toLocaleString('en-US')}`, per };
  if (l.amount === 'unlimited' && /^[KMGT]i?B$/.test(l.unit)) return { amount: 'Unlimited', per: '' };
  return { amount: `${l.amount === 'unlimited' ? 'Unlimited' : number(l.amount)} ${l.unit}`, per };
}
export const limitLine = (l: Limit): string => { const t = limitText(l); return [t.amount, t.per].filter(Boolean).join(' '); };

/** The one or two limits that say most: numbers before unpublished ones, and two different metrics. */
export function headline(offer: Offer): Limit[] {
  const known = offer.limits.filter((l) => !('unpublished' in l));
  const first = known[0] ?? offer.limits[0]!;
  const second = known.find((l) => l !== first && l.metric !== first.metric) ?? offer.limits.find((l) => l !== first && 'unpublished' in l);
  return second ? [first, second] : [first];
}

export const CARD = { 'not-required': 'No card needed', required: 'Card required', sometimes: 'Card sometimes', unknown: 'Card: not stated' } as const;
export const FACTS = {
  card: { label: 'Credit or debit card', 'not-required': 'Not needed', required: 'Required', sometimes: 'Sometimes', unknown: 'Not stated' },
  phone: { label: 'Phone number', 'not-required': 'Not needed', required: 'Required', sometimes: 'Sometimes', unknown: 'Not stated' },
  commercialUse: { label: 'Commercial use', allowed: 'Allowed', 'not-allowed': 'Not allowed', restricted: 'Restricted', unknown: 'No limit found' },
  trainsOnData: { label: 'Trains on your data', yes: 'Yes', no: 'No', 'opt-out': 'Yes, unless you opt out', varies: 'Depends', unknown: 'Not stated' },
  atLimit: { label: 'At the limit', stops: 'It stops', throttles: 'It slows down', bills: 'You are charged', depends: 'Depends', unknown: 'Not stated' },
} as const satisfies Record<string, { label: string; [value: string]: string }>;
export type FactKey = keyof typeof FACTS;
export const factText = (offer: Offer, key: FactKey): string => (FACTS[key] as Record<string, string>)[offer[key].value]!;
