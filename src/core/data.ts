import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PROJECT } from './config.ts';
import { goneSchema, offerSchema, type Dataset, type Gone, type Offer } from './schema.ts';

const read = (path: string): unknown => JSON.parse(readFileSync(path, 'utf8'));

/** Reads and checks every file under data/. Throws one error that lists all problems. */
export function readData(dir = 'data'): { offers: Offer[]; gone: Gone[] } {
  const problems: string[] = [];
  const offers: Offer[] = [];
  const gone: Gone[] = [];
  const check = <T>(where: string, result: { success: true; data: T } | { success: false; error: { issues: { path: PropertyKey[]; message: string }[] } }): T | undefined => {
    if (result.success) return result.data;
    for (const i of result.error.issues) problems.push(`${where}: ${i.path.join('.')} ${i.message}`);
    return undefined;
  };
  for (const file of readdirSync(join(dir, 'offers')).sort()) {
    const offer = check(file, offerSchema.safeParse(read(join(dir, 'offers', file))));
    if (!offer) continue;
    if (`${offer.id}.json` !== file) problems.push(`${file}: the id is "${offer.id}", so the file must be ${offer.id}.json`);
    offers.push(offer);
  }
  for (const item of read(join(dir, 'gone.json')) as { id: string }[]) {
    const g = check(`gone.json ${item.id}`, goneSchema.safeParse(item));
    if (g) gone.push(g);
  }
  const ids = new Set(offers.map((o) => o.id));
  for (const g of gone) for (const id of g.instead) if (!ids.has(id)) problems.push(`gone.json ${g.id}: "${id}" is not an offer`);
  if (problems.length) throw new Error(problems.join('\n'));
  offers.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  return { offers, gone };
}

export function buildDataset(dir = 'data'): Dataset {
  const { offers, gone } = readData(dir);
  const generatedAt = [...offers, ...gone].map((o) => o.checkedAt).sort().at(-1) ?? '';
  return { schema: 1, generatedAt, staleAfterDays: PROJECT.staleAfterDays, offers, gone };
}
