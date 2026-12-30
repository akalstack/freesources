import { TriangleAlertIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { KINDS, PROJECT, type KindId } from '../../core/config.ts';
import type { Limit, Offer } from '../../core/schema.ts';
import { isStale } from '../../core/stale.ts';
import { CARD, headline, limitText } from '../../core/view.ts';
import { lower } from '../lib/site.ts';
import { CardIcon, ProviderIcon } from './icons.tsx';
import { Badge } from './ui/badge.tsx';

export const Time = ({ iso, children }: { iso: string; children: string }) => <time dateTime={iso}>{children}</time>;

/** "gpt-oss-120b and 3 more" for a long list of models. */
const few = (list = '') => { const [first, ...rest] = list.split(', '); return rest.length > 1 ? `${first} and ${rest.length} more` : list; };
/** "5 requests a minute" does not need "Requests" again. */
export const repeated = (l: Limit) => 'unit' in l && l.metric.toLowerCase() === l.unit.toLowerCase();

/** The number stands out; "a minute" stays together beside it. */
export function LimitText({ limit }: { limit: Limit }) {
  const t = limitText(limit);
  return <><strong className={'unpublished' in limit ? 'unsaid' : undefined}>{t.amount}</strong>{t.per ? <> <span>{t.per}</span></> : null}</>;
}

export function Amount({ limit, big }: { limit: Limit; big?: boolean }) {
  const about = [repeated(limit) ? '' : limit.metric, few(limit.applies)].filter(Boolean).join(', ');
  return <div className={big ? 'amount amount-big' : 'amount'}><p><LimitText limit={limit} /></p>{about ? <small>{about}</small> : null}</div>;
}

const CARD_LOOK = { 'not-required': 'positive', required: 'caution', sometimes: 'caution', unknown: 'unsaid' } as const;
export const CardBadge = ({ offer }: { offer: Offer }) => <Badge variant={CARD_LOOK[offer.card.value]}><CardIcon value={offer.card.value} />{CARD[offer.card.value]}</Badge>;

export const Flag = ({ children, ...props }: { children: ReactNode; hidden?: boolean; 'data-stale'?: string }) => (
  <p className="flag" {...props}>
    <TriangleAlertIcon aria-hidden="true" /><span>{children}</span>
  </p>
);

/** One offer: who, what, how much, on what terms. The whole row opens it. */
export function OfferRow({ offer: o, now, level = 3 }: { offer: Offer; now: Date; level?: 2 | 3 }) {
  const Heading = `h${level}` as const;
  return (
    <li
      id={`offer-${o.id}`} data-id={o.id} data-kind={o.kind} data-categories={o.categories.join(' ')} data-card={o.card.value} data-commercial={o.commercialUse.value}
      className="row offer-columns"
    >
      <ProviderIcon provider={o.provider} />
      <div>
        <Heading className="row-name">
          <a href={`/o/${o.id}/`}>{o.name}</a>
        </Heading>
        <p className="row-summary">{o.summary}</p>
        {o.notice ? <Flag>{o.notice.text}</Flag> : null}
        <Flag data-stale={o.checkedAt} hidden={!isStale(o.checkedAt, PROJECT.staleAfterDays, now)}>Check is out of date</Flag>
      </div>
      <div className="row-limits">{headline(o).map((l, i) => <Amount key={i} limit={l} />)}</div>
      <div className="row-terms"><CardBadge offer={o} /><span>{KINDS[o.kind as KindId]}{o.expires ? `: ${lower(o.expires)}` : null}</span></div>
    </li>
  );
}

/** Says once what the columns are, so the numbers can be read straight down. */
export const ListHead = ({ id }: { id?: string }) => (
  <div id={id} className="offer-columns hidden border-b pb-2 text-xs text-muted-foreground md:not-data-empty:grid" aria-hidden="true"><span className="col-span-2">Offer</span><span>Main limits</span><span>Terms</span></div>
);
