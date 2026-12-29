import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { PROJECT } from '../core/config.ts';
import { readData } from '../core/data.ts';
import { checkLimits, reportMarkdown, staleOffers } from './check.ts';

const { values, positionals } = parseArgs({ allowPositionals: true, options: { confirm: { type: 'boolean', default: false }, help: { type: 'boolean', short: 'h', default: false } } });

if (values.help) {
  console.log(`Usage: npm run limits -- [offer ids] [--confirm]

Opens every official page and looks for the exact words behind each limit.
Writes report.md and report.json. Exits with 2 when something needs a person.

--confirm  Set today's date on the offers where every statement was found.
           It never changes a limit.`);
  process.exit(0);
}

const now = new Date();
const today = now.toISOString().slice(0, 10);
const data = readData();
const wanted = (item: { id: string }) => !positionals.length || positionals.includes(item.id);
const offers = data.offers.filter(wanted);
const gone = data.gone.filter(wanted);
if (!offers.length && !gone.length) { console.error('No offer has that id.'); process.exit(1); }

const findings = await checkLimits(offers, gone);

if (values.confirm) {
  // Only the date moves, and only when the page still says exactly what we stored.
  for (const offer of offers) {
    if (findings.some((f) => f.id === offer.id && f.verdict !== 'ok')) continue;
    const path = `data/offers/${offer.id}.json`;
    writeFileSync(path, readFileSync(path, 'utf8').replace(/("checkedAt": ")\d{4}-\d{2}-\d{2}(")/, `$1${today}$2`));
    offer.checkedAt = today;
  }
}

const stale = staleOffers([...offers, ...gone], PROJECT.staleAfterDays, now);
const flagged = findings.filter((f) => f.verdict !== 'ok');
const report = reportMarkdown(findings, stale, now);
writeFileSync('report.md', report);
writeFileSync('report.json', `${JSON.stringify({ checkedOn: today, findings: flagged, stale }, null, 2)}\n`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
console.log(report);
process.exitCode = flagged.some((f) => f.verdict !== 'manual') || stale.length ? 2 : 0;
