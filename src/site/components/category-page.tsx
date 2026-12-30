import type { CategoryId } from '../../core/config.ts';
import { CATEGORIES } from '../../core/config.ts';
import { inCategory, lower, type Site } from '../lib/site.ts';
import { CategoryLinks } from './category-links.tsx';
import { Crumbs } from './crumbs.tsx';
import { ListHead, OfferRow } from './offer-row.tsx';

export function CategoryPage({ site, id }: { site: Site; id: CategoryId }) {
  const offers = inCategory(site.offers, id);
  return (
    <>
      <div className="-mt-3 grid gap-1.5 md:-mt-5">
        <Crumbs />
        <h1>Free {lower(CATEGORIES[id])}</h1>
        <p className="text-muted-foreground sm:text-lg">{offers.length} {offers.length === 1 ? 'offer' : 'offers'} with limits from official pages.<span className="needs-js"> <a className="link" href={`/?category=${id}`}>Search and filter these</a></span></p>
      </div>
      <div className="grid items-start gap-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <div><ListHead /><ol className="max-md:border-t">{offers.map((o) => <OfferRow key={o.id} offer={o} now={site.now} level={2} />)}</ol></div>
        <nav aria-labelledby="cats" className="lg:sticky lg:top-4 lg:order-first lg:max-h-[calc(100dvh-1rem)] lg:overflow-y-auto lg:px-3 lg:py-1 lg:-ml-3 lg:[scrollbar-width:thin]"><h2 id="cats" className="mb-1 text-sm">Categories</h2><CategoryLinks categories={site.categories} current={id} /></nav>
      </div>
    </>
  );
}
