import { CATEGORIES, type CategoryId } from './config.ts';
import type { Offer } from './schema.ts';

/** What the search reads. Small, because the website downloads it too. */
export interface Entry { id: string; name: string; provider: string; summary: string; categories: string[]; keywords: string[]; metrics: string; kind: string }
export const toEntry = (o: Offer): Entry => ({ id: o.id, name: o.name, provider: o.provider, summary: o.summary, categories: o.categories, keywords: o.keywords, metrics: [...new Set(o.limits.flatMap((l) => [l.metric, l.applies ?? '']))].filter(Boolean).join(' '), kind: o.kind });

const STOP = new Set('a an and any api are best can do for free from get give good have how i in is it limit limits me my need no not of on or provider service some something tier that the there to tool use want what which with without credit credits card required'.split(' '));

/** Phrases that mean a category. Longest match first, so "text to speech" never counts as "speech to text". */
const PHRASES: [RegExp, CategoryId][] = [
  [/\b(text[- ]to[- ]speech|tts|voice ?over|read aloud|narrat\w+|speech synthesis)\b/g, 'text-to-speech'],
  [/\b(speech[- ]to[- ]text|stt|transcri\w+|subtitles?|dictation|whisper)\b/g, 'speech-to-text'],
  [/\b(real[- ]?time voice|voice agents?|live api|voice chat|voice conversation)\b/g, 'realtime-voice'],
  [/\b(vector (database|db|store|search)|vectors?)\b/g, 'vector-database'],
  [/\b(embeddings?|rerank\w*|semantic search)\b/g, 'embeddings'],
  [/\b(web search|search api|scrap\w+|crawl\w*|google search)\b/g, 'web-search'],
  [/\b(image generation|generate images?|text[- ]to[- ]image|images? ai|ai images?|picture generation)\b/g, 'ai-image'],
  [/\b(coding agents?|code completion|code assistant|ai coding|copilot)\b/g, 'ai-coding'],
  [/\b(llms?|chat ?bots?|language models?|ai models?|chat models?|ai text|inference)\b/g, 'ai-text'],
  [/\b(gpus?|notebooks?|machine learning)\b/g, 'gpu'],
  [/\b(vms?|virtual machines?|vps|servers?|serverless|functions?)\b/g, 'compute'],
  [/\b(databases?|db|sql|postgres\w*|mysql|sqlite|redis|nosql)\b/g, 'database'],
  [/\b(object storage|file storage|storage|buckets?|s3|uploads?)\b/g, 'storage'],
  [/\b(e-?mails?|smtp|newsletters?)\b/g, 'email'],
  [/\b(auth\w*|log ?in|sign[- ]?in|sso|oauth|captcha)\b/g, 'auth'],
  [/\b(ci|ci\/cd|pipelines?|build minutes)\b/g, 'ci'],
  [/\b(monitoring|error tracking|analytics|logs|logging|observability|uptime|metrics)\b/g, 'monitoring'],
  [/\b(web ?hosting|host\w*|static sites?|websites?|deploy\w*)\b/g, 'hosting'],
  [/\b(queues?|cron|background jobs?|schedul\w+)\b/g, 'queue'],
];

export interface Need { words: string[]; /** Words that are not part of a category phrase */ own: string[]; categories: CategoryId[]; noCard: boolean; commercial: boolean }

export function readNeed(query: string): Need {
  let text = query.toLowerCase();
  const noCard = /\b(no|without|not? need(ing)?( a)?)( an?| any)? ?(credit |debit |bank )?(card|payment)\b/.test(text);
  const commercial = /\b(commercial|business|production|client work)\b/.test(text) && !/\bnon-?commercial\b/.test(text);
  text = text.replace(/\b(commercial(ly)?|business|production)( use)?\b/g, ' ');
  const wordsIn = (t: string) => [...new Set((t.match(/[\p{L}\p{N}][\p{L}\p{N}.+#-]*/gu) ?? []).map((w) => w.replace(/[.-]+$/, '')).filter((w) => w && !STOP.has(w)))];
  const categories: CategoryId[] = [];
  let rest = text;
  for (const [pattern, id] of PHRASES) rest = rest.replace(pattern, () => { if (!categories.includes(id)) categories.push(id); return ' '; });
  return { words: wordsIn(text), own: wordsIn(rest), categories, noCard, commercial };
}

const fold = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
const starts = (hay: string, word: string) => new RegExp(`(^|[^\\p{L}\\p{N}])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u').test(hay);
const stem = (w: string) => (w.length > 4 ? w.replace(/(ies|es|s)$/, '') : w);

/** Ranks entries for a need. An entry must match a category the words point to, or a word of its own. */
export function search(entries: Entry[], query: string): { id: string; score: number }[] {
  const need = readNeed(query);
  if (!need.words.length && !need.categories.length) return entries.map((e) => ({ id: e.id, score: 0 }));
  const words = need.words.map((w) => stem(fold(w)));
  const own = new Set(need.own.map((w) => stem(fold(w))));
  const scored = entries.map((e) => {
    const fields: [string, number][] = [[fold(`${e.name} ${e.id.replace(/-/g, ' ')}`), 8], [fold(e.provider), 6], [fold(e.keywords.join(' ')), 5], [fold(e.categories.map((c) => CATEGORIES[c as CategoryId]).join(' ')), 4], [fold(e.summary), 3], [fold(e.metrics), 2]];
    let score = 0;
    let hits = 0;
    let ownHit = false;
    for (const word of words) {
      const best = Math.max(0, ...fields.map(([text, weight]) => (starts(text, word) ? weight : 0)));
      if (best) { hits++; score += best; ownHit ||= own.has(word); }
    }
    // The first category is what the offer is mainly for.
    let inCategory = false;
    for (const c of need.categories) {
      const at = e.categories.indexOf(c);
      if (at >= 0) { inCategory = true; score += at === 0 ? 14 : 9; }
    }
    if (!inCategory && !ownHit) return { id: e.id, score: 0, inCategory };
    if (e.kind === 'always-free') score += 2;
    return { id: e.id, inCategory, score: score * (0.5 + 0.5 * (words.length ? hits / words.length : 1)) };
  }).filter((r) => r.score > 0);
  const top = Math.max(0, ...scored.map((r) => r.score));
  return scored.filter((r) => r.inCategory || r.score >= top * 0.3).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id)).map(({ id, score }) => ({ id, score }));
}
