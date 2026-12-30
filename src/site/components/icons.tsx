import {
  ActivityIcon, AudioLinesIcon, BracesIcon, BrainIcon, BriefcaseBusinessIcon, CaptionsIcon, CloudIcon, CodeXmlIcon, CreditCardIcon, DatabaseIcon, FolderIcon, GaugeIcon, GitBranchIcon,
  GlobeIcon, GpuIcon, Icon, ImageIcon, KeyRoundIcon, ListOrderedIcon, MailIcon, MessageSquareTextIcon, PanelsTopLeftIcon, SmartphoneIcon, SquareFunctionIcon, Volume2Icon, WaypointsIcon,
  type IconNode, type LucideIcon, type LucideProps,
} from 'lucide-react';
import type { CategoryId } from '../../core/config.ts';
import type { Offer } from '../../core/schema.ts';
import type { FactKey } from '../../core/view.ts';
import providers from '../icons.json';
import { cn } from '../lib/utils.ts';

/** Line icons are Lucide (ISC). They are always decorative: the words beside them carry the meaning. */
const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  'ai-text': MessageSquareTextIcon, 'ai-coding': CodeXmlIcon, 'ai-image': ImageIcon, 'text-to-speech': Volume2Icon, 'speech-to-text': CaptionsIcon, 'realtime-voice': AudioLinesIcon,
  embeddings: BracesIcon, 'web-search': GlobeIcon, compute: SquareFunctionIcon, gpu: GpuIcon, hosting: PanelsTopLeftIcon, database: DatabaseIcon, 'vector-database': WaypointsIcon,
  storage: FolderIcon, queue: ListOrderedIcon, email: MailIcon, auth: KeyRoundIcon, ci: GitBranchIcon, monitoring: ActivityIcon, cloud: CloudIcon,
};
export function CategoryIcon({ id, ...props }: { id: CategoryId } & LucideProps) {
  const Shape = CATEGORY_ICONS[id];
  return <Shape aria-hidden="true" {...props} />;
}

/** Lucide's credit card, changed by us: struck through when no card is needed, dashed when nobody says. */
const NO_CARD: IconNode = [['rect', { width: '20', height: '14', x: '2', y: '5', rx: '2', key: 'a' }], ['path', { d: 'M2 10h20M4.5 21.5l15-19', key: 'b' }]];
const CARD_UNKNOWN: IconNode = [['rect', { width: '20', height: '14', x: '2', y: '5', rx: '2', strokeDasharray: '3 3.2', key: 'a' }]];
export function CardIcon({ value, ...props }: { value: Offer['card']['value'] } & LucideProps) {
  if (value === 'required' || value === 'sometimes') return <CreditCardIcon aria-hidden="true" {...props} />;
  return <Icon iconNode={value === 'unknown' ? CARD_UNKNOWN : NO_CARD} aria-hidden="true" {...props} />;
}

const FACT_ICONS = { phone: SmartphoneIcon, commercialUse: BriefcaseBusinessIcon, trainsOnData: BrainIcon, atLimit: GaugeIcon } as const;
export function FactIcon({ offer, fact, ...props }: { offer: Offer; fact: FactKey } & LucideProps) {
  if (fact === 'card') return <CardIcon value={offer.card.value} {...props} />;
  const Shape = FACT_ICONS[fact];
  return <Shape aria-hidden="true" {...props} />;
}

/** Letters for the few providers without an icon. Two capitals if the name has them, or its first two letters. */
export function letters(provider: string): string {
  const capitals = provider.match(/[A-Z]/g) ?? [];
  return capitals.length > 1 ? capitals.slice(0, 2).join('') : provider.slice(0, 2);
}

/** The provider's own icon, served by us, on a white tile so it looks right in light and dark. */
export function ProviderIcon({ provider, className, lazy = true }: { provider: string; className?: string; lazy?: boolean }) {
  const own = (providers as Record<string, { file: string; fills?: boolean }>)[provider];
  const tile = cn('grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg', className);
  if (!own) return <span className={cn(tile, 'bg-accent font-bold tracking-tight text-accent-foreground')} aria-hidden="true">{letters(provider)}</span>;
  return (
    <span className={cn(tile, 'bg-white', !own.fills && 'border p-1')}>
      <img src={`/icons/${own.file}`} alt="" width={40} height={40} decoding="async" loading={lazy ? 'lazy' : undefined} className="size-full object-contain" />
    </span>
  );
}

/** A glass filled to a line: how much you get before it is full. */
export const Mark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
    <path className="fill-primary" d="M7.9 13h16.2l-1.3 12.8a2.2 2.2 0 0 1-2.2 2H11.4a2.2 2.2 0 0 1-2.2-2z" />
    <path className="fill-none stroke-primary" strokeWidth="2.5" strokeLinejoin="round" d="M5.5 3h21l-2.4 23.3A3 3 0 0 1 21.1 29H10.9a3 3 0 0 1-3-2.7z" />
    <path className="stroke-level" strokeWidth="3" d="M8.2 13h15.6" />
  </svg>
);
