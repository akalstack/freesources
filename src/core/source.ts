import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { DATA_URL, PROJECT } from './config.ts';
import type { Dataset } from './schema.ts';

export interface Loaded { data: Dataset; source: string; problem: string | null }

const TTL_MS = 6 * 3_600_000;
const FAILED_TTL_MS = 10 * 60_000;
const cacheDir = () => join(process.env.XDG_CACHE_HOME || join(homedir(), '.cache'), PROJECT.name);

function parse(text: string): Dataset {
  const v = JSON.parse(text) as Partial<Dataset> | null;
  if (v?.schema !== 1 || !Array.isArray(v.offers) || !Array.isArray(v.gone) || typeof v.generatedAt !== 'string' || typeof v.staleAfterDays !== 'number') throw new Error(`unexpected data format; update ${PROJECT.name}`);
  return v as Dataset;
}

/** The copy built into the published files. When run from the source it is read from data/. */
export async function builtIn(): Promise<Dataset> {
  if (process.env.FREESOURCES_BUNDLED) return FREESOURCES_DATASET;
  return (await import('./data.ts')).buildDataset();
}

let lastFailure = 0;

/**
 * Loads offers from FREESOURCES_DATA (a folder or base URL) or the website, whichever is set.
 * Falls back to a saved copy, then to the built-in copy. The newest of them wins.
 */
export async function loadData(base = process.env.FREESOURCES_DATA || DATA_URL): Promise<Loaded> {
  if (!/^https?:\/\//.test(base)) return { data: parse(await readFile(join(base, 'offers.json'), 'utf8')), source: base, problem: null };

  const url = `${base.replace(/\/$/, '')}/offers.json`;
  const cached = join(cacheDir(), `${createHash('sha256').update(url).digest('hex').slice(0, 16)}.json`);
  const own = await builtIn();
  const newest = (data: Dataset, problem: string | null): Loaded =>
    data.generatedAt >= own.generatedAt ? { data, source: url, problem } : { data: own, source: 'built-in copy', problem };

  const age = await stat(cached).then((s) => Date.now() - s.mtimeMs, () => Infinity);
  const saved = async () => parse(await readFile(cached, 'utf8'));
  if (age < TTL_MS) {
    try { return newest(await saved(), null); } catch { /* fetch a fresh copy below */ }
  }
  let reason = 'the last download failed';
  if (Date.now() - lastFailure > FAILED_TTL_MS) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(6000), headers: { 'user-agent': PROJECT.name } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      const data = parse(text);
      try {
        await mkdir(cacheDir(), { recursive: true });
        const temporary = `${cached}.${process.pid}.tmp`;
        await writeFile(temporary, text);
        await rename(temporary, cached);
      } catch { /* a read-only home is fine */ }
      return newest(data, null);
    } catch (error) {
      lastFailure = Date.now();
      reason = (error as Error).message;
    }
  }
  const problem = `Could not download newer data (${reason}). Using a saved copy; compare each checked date with today.`;
  try { return newest(await saved(), problem); } catch { return { data: own, source: 'built-in copy', problem }; }
}
