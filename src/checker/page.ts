/** Turns a fetched page into plain text that a stored quote can be looked up in. */

const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '-', mdash: '-', rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', hellip: '...', times: 'x', middot: '·', bull: '•', reg: '®', trade: '™', copy: '©' };

export function decode(text: string): string {
  return text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex?: string, dec?: string, name?: string) => {
    if (name) return NAMED[name.toLowerCase()] ?? all;
    const code = hex ? parseInt(hex, 16) : Number(dec);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ' ';
  });
}

export function htmlToText(source: string): string {
  return decode(source
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<(br|\/p|\/div|\/li|\/tr|\/h[1-6]|\/section|\/dt|\/dd)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' '))
    .split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
}

export const isHtml = (body: string, type = '') => /html/i.test(type) || /^\s*(<!doctype html|<html)/i.test(body);
export const toText = (body: string, type = '') => (isHtml(body, type) ? htmlToText(body) : body);

/** Ignores case, spacing, typographic quotes and dashes, and Markdown marks. Digits and units always count. */
export function normalise(text: string): string {
  return decode(text)
    .normalize('NFKC')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>\n]+>/g, ' ')
    .replace(/[\u200b-\u200d\ufeff\u00ad]/g, '')
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[‐-―−]/g, '-')
    .replace(/[*_`|#\\]/g, ' ')
    .replace(/:?-{3,}:?/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/ ([,.;:)])/g, '$1')
    .trim().toLowerCase();
}

/** How far apart two parts of a quote joined by " … " may be. */
const GAP = 700;

/** Looks for a quote in a normalised page. " … " joins a heading and a value, which must follow each other closely. */
export function findQuote(page: string, quote: string): boolean {
  const parts = quote.split(' … ').map(normalise);
  for (let start = page.indexOf(parts[0]!); start >= 0; start = page.indexOf(parts[0]!, start + 1)) {
    let end = start + parts[0]!.length;
    const rest = parts.slice(1).every((part) => {
      const at = page.indexOf(part, end);
      if (at < 0 || at - end > GAP) return false;
      end = at + part.length;
      return true;
    });
    if (rest) return true;
  }
  return false;
}
export const hasQuote = (page: string, quote: string): boolean => findQuote(normalise(page), quote);
