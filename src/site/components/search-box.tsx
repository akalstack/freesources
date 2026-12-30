import { SearchIcon } from 'lucide-react';
import { Input } from './ui/input.tsx';

export const SearchBox = ({ required, hint }: { required?: boolean; hint?: boolean }) => (
  <label className="group/search relative min-w-0 flex-1">
    <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
    <span className="sr-only">What do you need?</span>
    <Input type="search" name="q" required={required} placeholder="Try: text to speech, no card" enterKeyHint="search" autoCapitalize="none" aria-keyshortcuts={hint ? '/' : undefined} className="appearance-none pl-11 pointer-fine:h-11" />
    {hint ? <kbd aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 hidden h-6 min-w-6 -translate-y-1/2 place-items-center rounded border font-sans text-xs text-muted-foreground group-focus-within/search:hidden pointer-fine:grid pointer-fine:group-has-[input:not(:placeholder-shown)]/search:hidden pointer-fine:group-focus-within/search:hidden">/</kbd> : null}
  </label>
);
