import { ArrowUpRightIcon, CalendarCheckIcon, FileTextIcon, GiftIcon, LayersIcon, MapPinIcon, RotateCcwIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { CATEGORIES, KINDS, PROJECT, type CategoryId, type KindId } from '../../core/config.ts';
import { caveatText, type Limit, type Offer } from '../../core/schema.ts';
import { ageInDays, isStale } from '../../core/stale.ts';
import { FACTS, factText, headline, type FactKey } from '../../core/view.ts';
import { day, lower, reportUrl, type Site } from '../lib/site.ts';
import { cn } from '../lib/utils.ts';
import { CodeBox } from './code-box.tsx';
import { Crumbs } from './crumbs.tsx';
import { FactIcon, ProviderIcon } from './icons.tsx';
import { Amount, LimitText, ListHead, OfferRow, repeated, Time } from './offer-row.tsx';
import { buttonVariants } from './ui/button.tsx';
import { Card, CardContent, CardFooter } from './ui/card.tsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table.tsx';

const NOTICE = 'rounded-lg bg-caution px-4 py-3 text-caution-foreground [&_a]:text-inherit';
const DEFS = '[&>div]:grid [&>div]:gap-x-4 [&>div]:gap-y-0.5 [&>div]:border-b [&>div:last-child]:border-0 [&_dt]:flex [&_dt]:items-start [&_dt]:gap-2.5 [&_dt]:text-muted-foreground [&_dt_svg]:mt-0.5 [&_dt_svg]:size-4.5 [&_dt_svg]:shrink-0';
/** What costs money or shuts someone out stands out from the other answers. */
const CARE = ['card-required', 'atLimit-bills', 'commercialUse-not-allowed'];
const factLook = (o: Offer, key: FactKey) => (o[key].value === 'unknown' ? 'unsaid' : cn('font-semibold', CARE.includes(`${key}-${o[key].value}`) && 'text-caution-foreground'));

/** Several limits of one model often come from one line on the page, so they share its name and source. */
function group(limits: Limit[]): Limit[][] {
  const runs: Limit[][] = [];
  for (const l of limits) {
    const last = runs.at(-1);
    if (last && l.applies && l.applies === last[0]!.applies && l.source === last[0]!.source && l.quote === last[0]!.quote) last.push(l);
    else runs.push([l]);
  }
  return runs;
}

export function OfferPage({ offer: o, site }: { offer: Offer; site: Site }) {
  const main = o.categories[0] as CategoryId;
  const top = headline(o);
  const source = (key: string, quote?: string) => (
    <>
      <a className="link inline-flex items-center gap-2 text-sm max-md:min-h-11" href={o.sources[key]!.url} rel="noopener"><FileTextIcon className="size-4 shrink-0" aria-hidden="true" />{o.sources[key]!.title}</a>
      {quote ? <q className="block max-w-[56ch] text-sm wrap-anywhere text-muted-foreground md:mt-0.5">{quote.replace(/\*\*|`/g, '').replace(/\s*\|\s*/g, ' | ')}</q> : null}
    </>
  );
  // A column that says the same on every line is said once above the table instead.
  const column = (f: (l: Limit) => string | undefined) => {
    const values = o.limits.map(f);
    const shared = values.length > 1 && values[0] && values.every((v) => v === values[0]) ? values[0] : undefined;
    return { shared, shown: !shared && values.some(Boolean) };
  };
  const [scope, resets] = [column((l) => l.scope), column((l) => l.resets)];

  const amount = (l: Limit) => (
    <>
      <p><LimitText limit={l} /></p>
      {l.note ? <span className="block text-sm text-muted-foreground">{l.note}</span> : null}
      {'unpublished' in l && l.seeUrl ? <span className="block text-sm"><a className="link inline-flex items-center max-md:min-h-11" href={l.seeUrl} rel="noopener">See yours after signing in</a></span> : null}
    </>
  );
  // On a phone each limit is a small block: what and how much first, the proof under it.
  const CELL = 'px-0 py-3 pr-6 align-top whitespace-normal last:pr-0 max-md:block max-md:p-0';
  const cell = (label: string, value: ReactNode, className?: string) => <TableCell role="cell" className={cn(CELL, !value && 'max-md:hidden', className)}>{value ? <><span className="text-muted-foreground md:hidden">{label}: </span>{value}</> : null}</TableCell>;
  const line = (ls: Limit[], i: number) => {
    const [l] = ls as [Limit];
    const several = ls.length > 1;
    return (
      <TableRow key={i} role="row" className="hover:bg-transparent max-md:grid max-md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] max-md:gap-x-4 max-md:gap-y-1.5 max-md:py-3.5">
        <th role="rowheader" scope="row" className={cn(CELL, 'text-left font-medium wrap-anywhere md:w-[28%]', several && 'font-bold max-md:col-span-2')}>
          {several ? l.applies : l.metric}{!several && l.applies ? <span className="block text-sm font-normal text-muted-foreground">{l.applies}</span> : null}
        </th>
        {several ? (
          <TableCell role="cell" className={cn(CELL, 'max-md:col-span-2')} colSpan={1 + Number(scope.shown) + Number(resets.shown)}>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-2">
              {ls.map((x, n) => (
                <li key={n} className="limit">{repeated(x) ? null : <span className="block text-sm text-muted-foreground">{x.metric}</span>}{amount(x)}{[scope.shown && x.scope && `Counted per ${x.scope}`, resets.shown && x.resets && `Resets: ${lower(x.resets)}`].filter(Boolean).map((t) => <span key={String(t)} className="block text-sm text-muted-foreground">{t}</span>)}</li>
              ))}
            </ul>
          </TableCell>
        ) : (
          <>
            <TableCell role="cell" className={cn(CELL, 'limit')}>{amount(l)}</TableCell>
            {scope.shown ? cell('Counted per', l.scope, 'max-md:col-start-2 max-md:text-sm') : null}
            {resets.shown ? cell('Resets', l.resets, 'max-md:col-start-2 max-md:text-sm') : null}
          </>
        )}
        <TableCell role="cell" className={cn(CELL, 'max-md:col-span-2 md:w-[32%]')}>{source(l.source, l.quote)}</TableCell>
      </TableRow>
    );
  };
  const head = (label: string) => <TableHead role="columnheader" scope="col" className="px-0 pr-6 text-sm font-normal text-muted-foreground last:pr-0">{label}</TableHead>;
  const brief = (label: string, key: FactKey) => <div><dt><FactIcon offer={o} fact={key} />{label}</dt><dd><span className={factLook(o, key)}>{factText(o, key)}</span></dd></div>;
  const fact = (key: FactKey) => {
    const f = o[key];
    return (
      <div key={key}><dt><FactIcon offer={o} fact={key} />{FACTS[key].label}</dt><dd>
        <strong className={factLook(o, key)}>{factText(o, key)}</strong>
        {f.note ? <span className="mt-0.5 block text-sm text-muted-foreground">{f.note}</span> : null}
        {'quote' in f ? <span className="block">{source(f.source)}</span> : null}
      </dd></div>
    );
  };
  const similar = site.offers.filter((x) => x !== o && x.categories.includes(main)).sort((a, b) => Number(b.categories[0] === main) - Number(a.categories[0] === main)).slice(0, 4);

  return (
    <>
      <div className="-mt-3 grid gap-2 md:-mt-5">
        <Crumbs category={main} />
        <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 md:gap-x-5">
          <ProviderIcon provider={o.provider} lazy={false} className="size-14 rounded-xl text-xl md:row-span-2 md:size-18" />
          <h1 className="md:self-end">{o.name}</h1>
          <p className="max-w-[64ch] text-muted-foreground max-md:col-span-2 sm:text-lg md:self-start">{o.summary}</p>
        </header>
      </div>
      <p className={NOTICE} data-stale={o.checkedAt} hidden={!isStale(o.checkedAt, PROJECT.staleAfterDays, site.now)}><strong>This check is out of date.</strong> We last read the official pages <span data-age="">{ageInDays(o.checkedAt, site.now)}</span> days ago. Open the source before you rely on a limit.</p>
      {o.notice ? <p className={NOTICE}><strong>{o.notice.text}</strong> {source(o.notice.source)}</p> : null}
      <div className="grid gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,1fr)_21rem] lg:grid-rows-[auto_1fr]">
        <section aria-label="Main limits" className="grid content-start gap-4 sm:grid-cols-2 sm:gap-8">
          {top.map((l, i) => <Amount key={i} limit={l} big />)}
          {o.limits.length > top.length ? <p className="sm:col-span-2 sm:-mt-5"><a className="link-row" href="#limits">See all {o.limits.length} limits</a></p> : null}
        </section>
        <aside aria-label="In short" className="lg:row-span-2">
          <Card className="gap-0 bg-muted py-0 text-base ring-border lg:sticky lg:top-5">
            <CardContent className="px-5 py-2">
              <dl className={cn(DEFS, '[&>div]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] [&>div]:py-3')}>
                {brief('Card', 'card')}{brief('At the limit', 'atLimit')}{brief('Commercial use', 'commercialUse')}
                <div><dt><GiftIcon aria-hidden="true" />Kind</dt><dd><span className="font-semibold">{KINDS[o.kind as KindId]}</span>{o.expires ? <span className="block text-sm text-muted-foreground">{o.expires}</span> : null}</dd></div>
              </dl>
            </CardContent>
            <CardFooter className="grid gap-3 bg-transparent px-5 py-4">
              <a className={cn(buttonVariants({ size: 'lg' }), 'h-auto min-h-12 py-2 text-center font-semibold whitespace-normal')} href={o.signupUrl} rel="noopener">Open {o.provider}<ArrowUpRightIcon aria-hidden="true" /></a>
              <p className="flex items-center gap-2 text-sm text-muted-foreground"><CalendarCheckIcon className="size-4" aria-hidden="true" /><span>Checked <Time iso={o.checkedAt}>{day(o.checkedAt)}</Time></span></p>
            </CardFooter>
          </Card>
        </aside>
        <div className="grid min-w-0 content-start gap-11">
          <section aria-labelledby="limits">
            <h2 id="limits">Limits</h2>
            {scope.shared || resets.shared ? <p className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground [&_svg]:size-4 [&>span]:flex [&>span]:items-center [&>span]:gap-2">{scope.shared ? <span><LayersIcon aria-hidden="true" />Counted per {scope.shared}</span> : null}{resets.shared ? <span><RotateCcwIcon aria-hidden="true" />Resets: {lower(resets.shared)}</span> : null}</p> : null}
            <Table role="table" className="mt-3 text-base max-md:block max-md:border-t">
              <TableHeader role="rowgroup" className="max-md:sr-only"><TableRow role="row" className="hover:bg-transparent">{head('What')}{head('Free amount')}{scope.shown ? head('Counted per') : null}{resets.shown ? head('Resets') : null}{head('Official source')}</TableRow></TableHeader>
              <TableBody role="rowgroup" className="max-md:block [&_tr:last-child]:border-b">{group(o.limits).map(line)}</TableBody>
            </Table>
            <p className="mt-2 text-sm text-muted-foreground">Read on the provider's own pages on <Time iso={o.checkedAt}>{day(o.checkedAt)}</Time>. <a className="link-row" href={reportUrl(o)}>Report a wrong limit</a></p>
          </section>
          <section aria-labelledby="rules">
            <h2 id="rules">Before you sign up</h2>
            <dl className={cn(DEFS, 'mt-3 border-y [&>div]:py-3 [&>div]:sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]')}>
              {(['card', 'phone', 'commercialUse', 'trainsOnData', 'atLimit'] as const).map(fact)}
              {o.region ? <div><dt><MapPinIcon aria-hidden="true" />Region</dt><dd><strong className="font-semibold">{o.region.text}</strong><span className="block">{source(o.region.source)}</span></dd></div> : null}
            </dl>
          </section>
          {o.caveats.length ? <section aria-labelledby="know"><h2 id="know">Good to know</h2><ul className="mt-3 grid max-w-[70ch] list-disc gap-2 pl-5 marker:text-muted-foreground">{o.caveats.map((c, i) => <li key={i}>{caveatText(c)}{typeof c === 'string' ? null : <> <a className="link" href={o.sources[c.source]!.url} rel="noopener">Source</a></>}</li>)}</ul></section> : null}
          <section aria-labelledby="agent">
            <h2 id="agent">Use it from code or an agent</h2>
            <div className="mt-3 grid gap-3">
              {o.agent.env.length ? <p>Usual environment {o.agent.env.length === 1 ? 'variable' : 'variables'}: {o.agent.env.map((e, i) => <span key={e}>{i ? ', ' : null}<code>{e}</code></span>)}</p> : null}
              {o.agent.example ? <CodeBox id="example" title="Example" code={o.agent.example} /> : null}
              <p className="flex flex-wrap gap-x-6"><a className="link-row" href={o.agent.docs} rel="noopener">Read the docs</a><a className="link-row" href={`/data/offers/${o.id}.json`}>This page as JSON</a></p>
            </div>
          </section>
        </div>
      </div>
      {similar.length ? <section><h2 className="mb-3">More in {CATEGORIES[main]}</h2><ListHead /><ol className="max-md:border-t">{similar.map((x) => <OfferRow key={x.id} offer={x} now={site.now} />)}</ol></section> : null}
    </>
  );
}
