import { CATEGORIES, CATEGORY_IDS, KINDS, PROJECT, REPO_URL, type CategoryId } from '../../core/config.ts';
import { buildDataset } from '../../core/data.ts';
import type { Gone, Offer } from '../../core/schema.ts';

export const SITE = PROJECT.siteUrl;
export interface Site { offers: Offer[]; gone: Gone[]; categories: { id: CategoryId; label: string; count: number }[]; updated: string; now: Date }

export function toSite(data: { offers: Offer[]; gone: Gone[]; generatedAt: string }, now = new Date()): Site {
  const categories = CATEGORY_IDS.map((id) => ({ id, label: CATEGORIES[id], count: data.offers.filter((o) => o.categories.includes(id)).length })).filter((c) => c.count);
  return { offers: data.offers, gone: data.gone, categories, updated: data.generatedAt, now };
}
export const dataset = buildDataset();
export const site = toSite(dataset);

export const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** Lower case, unless the word is an acronym or a product name. */
export const lower = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0]!.toLowerCase() + s.slice(1) : s);
export const cut = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, s.lastIndexOf(' ', max - 1))}…`);

const KIND_ORDER = Object.keys(KINDS);
export const byKind = (a: Offer, b: Offer) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind);
/** Offers mainly for this category first. */
export const inCategory = (offers: Offer[], id: CategoryId) =>
  offers.filter((o) => o.categories.includes(id)).sort((a, b) => Number(b.categories[0] === id) - Number(a.categories[0] === id) || byKind(a, b));

export function reportUrl(o: Offer): string {
  const body = `Offer: ${o.name} (${o.id})\nPage: ${SITE}/o/${o.id}/\n\nWhich limit is wrong?\n\nWhat is it now?\n\nLink to the official page that says so:\n`;
  return `${REPO_URL}/issues/new?${new URLSearchParams({ title: `Wrong limit: ${o.name}`, body })}`;
}
