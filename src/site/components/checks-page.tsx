import type { ReactNode } from 'react';
import { PROJECT } from '../../core/config.ts';
import type { Site } from '../lib/site.ts';
import { Flag } from './offer-row.tsx';

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-x-12 gap-y-2 border-t py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"><h2 className="text-lg">{title}</h2><div className="max-w-[66ch]">{children}</div></section>
);

export function ChecksPage({ site }: { site: Site }) {
  const limits = site.offers.flatMap((o) => o.limits);
  const none = limits.filter((l) => 'unpublished' in l).length;
  return (
    <>
      <div className="grid gap-2.5"><h1>How we check limits</h1><p className="text-muted-foreground sm:text-lg">Free tiers change quietly. This is what we do about it.</p></div>
      <div className="max-w-5xl border-b">
        <Part title="One source for each limit"><p>All {limits.length} limits link to the provider's own page and keep the exact words that state them. Blog posts and other lists do not count.</p></Part>
        <Part title="No guesses">
          <p>Some answers are missing because the provider does not give them. We mark the gap instead of filling it.</p>
          <dl className="mt-4 grid gap-3 [&>div]:grid [&>div]:gap-x-4 [&>div]:gap-y-1 [&>div]:sm:grid-cols-[9rem_minmax(0,1fr)]">
            <div><dt><span className="unsaid">Not published</span></dt><dd>The provider shows this limit only after you sign in, or not at all. {none} limits here say this.</dd></div>
            <div><dt><span className="unsaid">Not stated</span></dt><dd>We did not find an official answer. Do not read it as a yes or a no.</dd></div>
          </dl>
        </Part>
        <Part title="A machine looks, a person decides"><p>Every week a script opens each official page and looks for those exact words. If they are gone, it opens a report on GitHub. It never changes a number, because it cannot know what a new number means. A person reads the page and updates it.</p></Part>
        <Part title="Old checks are marked"><p>If nobody has confirmed an offer for {PROJECT.staleAfterDays} days, its page and every agent answer say the check is out of date.</p><Flag>Check is out of date</Flag></Part>
        <Part title="What we list"><p>Real offers from the provider: free plans, free credits, extras in a paid plan, and programs for students, open source and startups. We do not list ways around a limit, shared keys or repeated trials.</p></Part>
        <Part title="Found a mistake?"><p>Each offer page has a "Report a wrong limit" link. You need a GitHub account.</p></Part>
      </div>
    </>
  );
}
