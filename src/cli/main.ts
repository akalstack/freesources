import { parseArgs } from 'node:util';
import { CATEGORY_IDS, KIND_IDS, PROJECT } from '../core/config.ts';
import { Service } from '../core/service.ts';

const HELP = `${PROJECT.displayName}: ${PROJECT.tagline}

  find "<need>"          Find free offers, such as: find "text to speech, no card"
  get <id>               Every limit of one offer, with sources
  compare <id> <id> ...  Put offers side by side
  categories             List categories and kinds

Options for find:
  --category <id>  ${CATEGORY_IDS.join(', ')}
  --kind <id>      ${KIND_IDS.join(', ')}
  --no-card        Only offers whose provider states that no card is needed
  --commercial     Leave out offers that forbid or restrict commercial use
  --limit <n>      Default 6

Answers are JSON.`;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

async function run(): Promise<Record<string, unknown> | string> {
  const { values, positionals: [command, ...rest] } = parseArgs({
    allowPositionals: true,
    options: { category: { type: 'string' }, kind: { type: 'string' }, 'no-card': { type: 'boolean' }, commercial: { type: 'boolean' }, limit: { type: 'string' }, help: { type: 'boolean', short: 'h' } },
  });
  const service = new Service();
  if (values.help || !command) return HELP;
  if (command === 'find') {
    if (values.category && !(CATEGORY_IDS as string[]).includes(values.category)) fail(`Unknown category. Use one of: ${CATEGORY_IDS.join(', ')}`);
    if (values.kind && !(KIND_IDS as string[]).includes(values.kind)) fail(`Unknown kind. Use one of: ${KIND_IDS.join(', ')}`);
    const limit = values.limit === undefined ? undefined : Number(values.limit);
    if (limit !== undefined && !(Number.isInteger(limit) && limit > 0)) fail('--limit needs a whole number above 0.');
    return service.find({ need: rest.join(' '), category: values.category, kind: values.kind, noCard: values['no-card'], commercialUse: values.commercial, limit });
  }
  if (command === 'get') return rest.length ? service.get(rest.join(' ')) : fail('Say which offer: get <id>');
  if (command === 'compare') return rest.length > 1 ? service.compare(rest) : fail('Give at least two ids.');
  if (command === 'categories') return service.categories();
  return fail(`Unknown command "${command}".\n\n${HELP}`);
}

try {
  const result = await run();
  console.log(typeof result === 'string' ? result : JSON.stringify(result, null, 2));
} catch (error) {
  fail((error as Error).message);
}
