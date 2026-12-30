import { CATEGORIES, type CategoryId } from '../../core/config.ts';

export const Crumbs = ({ category }: { category?: CategoryId }) => (
  <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
    <a className="link-row" href="/">All offers</a>{category ? <><span aria-hidden="true">/</span><a className="link-row" href={`/c/${category}/`}>{CATEGORIES[category]}</a></> : null}
  </nav>
);
