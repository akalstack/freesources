import { PROJECT } from '../../core/config.ts';
import { CARD, headline, limitLine } from '../../core/view.ts';
import { NPX } from './setups.ts';
import { SITE, type Site } from './site.ts';

export function llmsTxt(site: Site): string {
  return `# ${PROJECT.displayName}

> ${site.offers.length} free tiers and free credits from real services, for people and AI agents. Every limit was read from the provider's own page and has a source URL and a check date.

Data last checked ${site.updated}. Plain JSON, no key needed.

- All offers: ${SITE}/data/offers.json
- One offer: ${SITE}/data/offers/{id}.json
- MCP server: \`${NPX}\`
- Skill: \`npx skills add ${PROJECT.repo}\`

## Rules for using a limit

- Give the user the limit, its source URL and \`checkedAt\`.
- If \`checkedAt\` is more than ${PROJECT.staleAfterDays} days ago, say the limit may have changed and open the source.
- \`"unpublished": true\` means the provider gives no number. Do not fill one in. \`seeUrl\` is where a signed-in user sees theirs.
- \`"value": "unknown"\` means no official answer was found. It is not a yes or a no.
- \`period\` "once" is a one-time grant. "total" is a standing cap, such as storage.
${site.categories.map((c) => `\n## ${c.label}\n\n${site.offers.filter((o) => o.categories[0] === c.id).map((o) => `- [${o.name}](${SITE}/o/${o.id}/): ${headline(o).map((l) => `${limitLine(l)} (${l.metric.toLowerCase()})`).join(', ')}. ${CARD[o.card.value]}.`).join('\n')}`).filter((s) => s.includes('- [')).join('\n')}

## No longer free

${site.gone.map((g) => `- ${g.name}: ${g.text} Source: ${g.url}`).join('\n')}
`;
}
