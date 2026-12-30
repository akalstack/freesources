import type { ReactNode } from 'react';
import { Button } from './ui/button.tsx';

export const CodeBox = ({ id, title, code }: { id: string; title: ReactNode; code: string }) => (
  <div className="overflow-hidden rounded-lg border bg-card">
    <div className="flex min-h-11 items-center justify-between gap-3 border-b pl-4 text-sm text-muted-foreground">
      {title}<Button type="button" variant="ghost" data-copy={id} className="needs-js h-11 min-w-24 rounded-none text-accent-foreground focus-visible:-outline-offset-3 pointer-fine:h-11">Copy</Button>
    </div>
    <pre className="px-4 py-3 text-sm wrap-anywhere whitespace-pre-wrap"><code id={id} className="text-sm">{code}</code></pre>
  </div>
);
