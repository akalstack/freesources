import { PROJECT } from '../../core/config.ts';
import { SETUPS } from '../lib/setups.ts';
import { CodeBox } from './code-box.tsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.tsx';

const TOOLS = [
  ['find_free_offer', 'Find an offer by need, such as "free text to speech API, no card".'],
  ['get_offer', 'Every limit of one offer, with the official words behind it.'],
  ['compare_offers', 'Two to six offers side by side.'],
] as const;

export const AgentsPage = () => (
  <>
    <div className="grid gap-2.5">
      <h1>Give your agent the real limits</h1>
      <p className="max-w-[64ch] text-muted-foreground sm:text-lg">An agent's memory of free tiers is old. {PROJECT.displayName} lets it look up the current limit, with the source and the date, before it answers. No account and no key.</p>
    </div>
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <section aria-labelledby="setup">
        <h2 id="setup">Set it up</h2>
        <p className="mt-1.5 mb-4 text-muted-foreground">Use the skill or the MCP server, not both.</p>
        <Tabs defaultValue={SETUPS[0]!.id} data-tabs="" className="gap-4">
          <TabsList className="needs-js w-full sm:w-fit" aria-label="Your agent">
            {SETUPS.map((s) => <TabsTrigger key={s.id} value={s.id} id={`tab-${s.id}`} aria-controls={`panel-${s.id}`} className="min-h-11 sm:min-w-24">{s.label}</TabsTrigger>)}
          </TabsList>
          {SETUPS.map((s) => (
            <TabsContent key={s.id} value={s.id} keepMounted id={`panel-${s.id}`} aria-labelledby={`tab-${s.id}`} className="grid gap-4 text-base">
              <h3 className="without-js">{s.label}</h3>
              {s.steps.map((step, i) => <CodeBox key={step.title} id={`${s.id}-${i}`} title={<h4>{step.title}</h4>} code={step.code} />)}
            </TabsContent>
          ))}
        </Tabs>
      </section>
      <div className="grid content-start gap-11">
        <section><h2>What it can ask</h2><dl className="mt-3 border-y">{TOOLS.map(([name, text]) => <div key={name} className="border-b py-3 last:border-0"><dt className="font-semibold"><code>{name}</code></dt><dd className="mt-0.5 text-muted-foreground">{text}</dd></div>)}</dl></section>
        <section><h2>What it answers</h2><p className="mt-2 text-muted-foreground">Each answer carries the source URL and the day we checked it. If the check is older than {PROJECT.staleAfterDays} days, the answer says so. When a provider does not publish a number, the answer says "Not published" instead of guessing.</p></section>
      </div>
    </div>
  </>
);
