import { ChevronRightIcon, LayersIcon, SlidersHorizontalIcon, XIcon } from 'lucide-react';
import { KINDS, PROJECT, REPO_URL } from '../../core/config.ts';
import { byKind, type Site } from '../lib/site.ts';
import { categoryRow, CategoryLinks } from './category-links.tsx';
import { CategoryIcon } from './icons.tsx';
import { ListHead, OfferRow } from './offer-row.tsx';
import { SearchBox } from './search-box.tsx';
import { Button } from './ui/button.tsx';
import { Checkbox } from './ui/checkbox.tsx';
import { NativeSelect, NativeSelectOption } from './ui/native-select.tsx';
import { Sheet, SheetBody, SheetFooter, SheetHeader, SheetTitle } from './ui/sheet.tsx';

const Check = ({ name, label, count }: { name: string; label: string; count?: number }) => (
  <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm leading-tight select-none has-checked:font-semibold lg:rounded-lg lg:border lg:border-input lg:px-3 lg:hover:bg-muted lg:has-checked:border-primary lg:has-checked:bg-accent">
    <Checkbox name={name} value="1" form="filters" /><span data-label="">{label}</span>{count === undefined ? null : <span className="ml-auto text-muted-foreground lg:ml-0">{count}</span>}
  </label>
);

export function HomePage({ site }: { site: Site }) {
  const { offers, categories } = site;
  const groups = categories.map((c) => ({ ...c, offers: offers.filter((o) => o.categories[0] === c.id).sort(byKind) })).filter((g) => g.offers.length);
  const names = new Map(offers.map((o) => [o.id, o.name]));
  const choice = (value: string, label: string, count: number, shape: React.ReactNode) => (
    <label key={value} className={`${categoryRow} relative cursor-pointer select-none has-checked:bg-accent has-checked:font-semibold has-checked:text-accent-foreground has-focus-visible:outline-3 has-focus-visible:-outline-offset-1 has-focus-visible:outline-ring data-none:text-muted-foreground`}>
      <input type="radio" name="category" value={value} form="filters" defaultChecked={!value} className="pointer-events-none absolute opacity-0" />{shape}<span data-label="">{label}</span><span data-count="" className="ml-auto text-muted-foreground">{count}</span>
    </label>
  );
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:gap-5">
      <section className="grid gap-2.5">
        <h1>{PROJECT.tagline}</h1>
        <p className="max-w-[70ch] text-muted-foreground sm:text-lg">{offers.length} offers from cloud, AI and developer services. Every limit comes from the provider's own page, with a link and the date we read it.</p>
      </section>
      <div className="needs-js sticky top-0 z-10 -mx-4.5 border-b bg-background px-4.5 pt-[calc(.625rem+env(safe-area-inset-top,0px))] pb-2.5 lg:-mx-3 lg:flex lg:flex-wrap lg:gap-2.5 lg:border-0 lg:px-3 lg:after:absolute lg:after:inset-x-3 lg:after:bottom-0 lg:after:border-b lg:after:border-border">
        <form id="filters" role="search" autoComplete="off" className="flex min-w-0 gap-2.5 lg:min-w-72 lg:flex-1">
          <SearchBox hint />
          <Button type="button" variant="outline" data-sheet-open="sheet" aria-haspopup="dialog" className="h-12 border-input lg:hidden pointer-fine:h-11">
            <SlidersHorizontalIcon aria-hidden="true" />Filters<b id="active" className="grid h-6 min-w-6 place-items-center rounded-full bg-primary px-1.5 text-xs text-primary-foreground" hidden />
          </Button>
        </form>
        <div id="terms-home" className="hidden lg:block">
          <div id="terms" className="grid lg:flex lg:gap-2.5">
            <Check name="nocard" label="No card needed" count={offers.filter((o) => o.card.value === 'not-required').length} />
            <Check name="commercial" label="Hide offers that limit commercial use" />
            <label className="mt-2 grid gap-1.5 lg:mt-0">
              <span className="text-sm font-bold lg:sr-only">Kind</span>
              <NativeSelect name="kind" form="filters" className="w-full lg:w-56">
                <NativeSelectOption value="">Any kind</NativeSelectOption>
                {Object.entries(KINDS).map(([id, label]) => <NativeSelectOption key={id} value={id}>{label}</NativeSelectOption>)}
              </NativeSelect>
            </label>
          </div>
        </div>
      </div>
      <div className="grid items-start gap-x-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside aria-label="Categories" className="lg:sticky lg:top-31 lg:max-h-[calc(100dvh-7.75rem)] xl:top-18 xl:max-h-[calc(100dvh-4.5rem)] lg:overflow-y-auto lg:px-3 lg:py-1 lg:-ml-3 lg:[scrollbar-width:thin]">
          <div id="categories-home" className="needs-js hidden lg:block">
            <fieldset id="categories" className="min-w-0">
              <legend className="mb-1 text-sm font-bold">Category</legend>
              {choice('', 'Everything', offers.length, <LayersIcon aria-hidden="true" />)}
              {categories.map((c) => choice(c.id, c.label, c.count, <CategoryIcon id={c.id} />))}
            </fieldset>
          </div>
          <nav className="without-js mb-8" aria-label="Categories"><CategoryLinks categories={categories} /></nav>
        </aside>
        <div id="list" className="min-w-0 scroll-mt-24 lg:scroll-mt-36 xl:scroll-mt-24">
          <div className="grid gap-2.5 pb-3">
            <p id="count" role="status" className="text-sm text-muted-foreground [&>strong]:text-base [&>strong]:font-semibold [&>strong]:text-foreground"><strong>{offers.length} offers</strong></p>
            <ul id="chips" className="flex flex-wrap gap-2" aria-label="Filters that are on" hidden />
          </div>
          <div id="empty" className="grid justify-items-start gap-4 border-t py-10" hidden>
            <div className="grid gap-1.5"><h2 id="empty-title">No offers match</h2><p id="empty-why" className="max-w-[60ch] text-muted-foreground" /></div>
            <div className="flex flex-wrap gap-2.5"><Button type="button" id="keep-words" hidden className="h-auto min-h-11 max-w-full py-2 whitespace-normal" /><Button type="reset" form="filters" variant="outline" className="border-input">Clear everything</Button></div>
            <div className="mt-2 grid gap-2"><p className="text-sm text-muted-foreground">Or try one of these:</p><div className="flex flex-wrap gap-2">{['text to speech', 'postgres', 'send email', 'web hosting'].map((q) => <Button key={q} type="button" variant="secondary" data-try={q}>{q}</Button>)}</div></div>
            <p className="text-sm text-muted-foreground">If a free tier is missing, <a className="link" href={`${REPO_URL}/issues/new`}>suggest it on GitHub</a>.</p>
          </div>
          <ListHead id="list-head" />
          <ol id="results" hidden />
          <div id="groups" className="grid gap-9">
            {groups.map((g) => (
              <section key={g.id} className="group">
                <h2 id={g.id} className="border-b text-lg"><a href={`/c/${g.id}/`} className="group/title inline-flex min-h-12 items-center gap-2.5 hover:underline"><CategoryIcon id={g.id} className="size-5 text-accent-foreground" />{g.label}<ChevronRightIcon className="size-4 text-muted-foreground" aria-hidden="true" /></a></h2>
                <ol>{g.offers.map((o) => <OfferRow key={o.id} offer={o} now={site.now} />)}</ol>
              </section>
            ))}
          </div>
          <section id="gone" className="mt-14">
            <h2>No longer free</h2>
            <p className="mt-1 text-muted-foreground">Older lists still show these.</p>
            <ul className="mt-4 border-t">
              {site.gone.map((g) => (
                <li key={g.id} data-find={[g.name, g.provider, ...g.keywords].join(' ').toLowerCase()} className="grid gap-x-8 gap-y-1 border-b py-4 text-sm md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                  <h3 className="text-base leading-snug">{g.name}</h3>
                  <div className="grid gap-1 text-muted-foreground">
                    <p>{g.text}</p>
                    <p><a className="link inline-flex items-center max-md:min-h-11" href={g.url} rel="noopener">{g.title}</a></p>
                    {g.instead.length ? <p>Look at instead: {g.instead.map((id, i) => <span key={id}>{i ? ', ' : null}<a className="link" href={`/o/${id}/`}>{names.get(id) ?? id}</a></span>)}</p> : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      {/* The script copies these for each filter that is on. */}
      <template id="chip-look"><Button type="button" variant="secondary" className="h-auto min-h-11 py-1.5 text-left whitespace-normal pointer-fine:min-h-9"><XIcon aria-hidden="true" /></Button></template>
      <template id="clear-look"><Button type="button" variant="ghost" className="pointer-fine:h-9">Clear filters</Button></template>
      <Sheet id="sheet" aria-labelledby="sheet-title">
        <SheetHeader><SheetTitle id="sheet-title">Filters</SheetTitle></SheetHeader>
        <SheetBody id="sheet-body" className="grid content-start gap-6" />
        <SheetFooter><Button type="reset" form="filters" variant="outline" size="lg" className="border-input">Clear</Button><Button type="button" id="show" size="lg" className="flex-1" data-sheet-close="">Show {offers.length} offers</Button></SheetFooter>
      </Sheet>
    </div>
  );
}
