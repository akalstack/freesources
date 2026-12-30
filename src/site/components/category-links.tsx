import type { CategoryId } from '../../core/config.ts';
import type { Site } from '../lib/site.ts';
import { CategoryIcon } from './icons.tsx';

/** One look for a category, as a link here and as a choice in the filters. */
export const categoryRow = '-mx-2.5 flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 text-sm leading-tight hover:bg-muted active:bg-accent lg:pointer-fine:min-h-9 [&_svg]:size-4.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground';

export const CategoryLinks = ({ categories, current }: { categories: Site['categories']; current?: CategoryId }) => (
  <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-x-8 lg:grid-cols-1">
    {categories.map((c) => (
      <li key={c.id}>
        <a href={`/c/${c.id}/`} aria-current={c.id === current ? 'page' : undefined} className={`${categoryRow} aria-[current]:bg-accent aria-[current]:font-semibold aria-[current]:text-accent-foreground`}>
          <CategoryIcon id={c.id} />{c.label}<span className="ml-auto text-muted-foreground">{c.count}</span>
        </a>
      </li>
    ))}
  </ul>
);
