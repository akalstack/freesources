import { CATEGORIES, KINDS, PROJECT, REPO_URL, type CategoryId, type KindId } from '../core/config.ts';
import { caveatText, type Gone, type Limit, type Offer } from '../core/schema.ts';
import { toEntry } from '../core/search.ts';
import { ageInDays, isStale } from '../core/stale.ts';
import { CARD, FACTS, factText, headline, limitLine, limitText, type FactKey } from '../core/view.ts';
import { html, Safe } from './html.ts';

export const SITE = PROJECT.siteUrl;
export interface Context { offers: Offer[]; gone: Gone[]; categories: { id: CategoryId; label: string; count: number }[]; updated: string; now: Date; version: string }
interface Page { path: string; title: string; description: string; body: Safe; scripts?: string[]; index?: boolean }

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const time = (iso: string) => html`<time datetime="${iso}">${day(iso)}</time>`;
/** Lower case, unless the word is an acronym or a product name. */
const lower = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0]!.toLowerCase() + s.slice(1) : s);
const KIND_ORDER = Object.keys(KINDS);
const byKind = (a: Offer, b: Offer) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind);
const cut = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, s.lastIndexOf(' ', max - 1))}…`);

/** A glass filled to a line: how much you get before it is full. */
const MARK = html`<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><path class="fill" d="M6.7 14h18.6l-1.5 13.2A2 2 0 0 1 21.8 29H10.2a2 2 0 0 1-2-1.8z"/><path class="glass" d="M5 3h22l-2.8 24.4A2 2 0 0 1 22.2 29H9.8a2 2 0 0 1-2-1.6z"/><path class="level" d="M4 14h24"/></svg>`;
const CARD_ICON = html`<svg viewBox="0 0 20 16" aria-hidden="true"><rect x="1" y="1.5" width="18" height="13" rx="2.5"/><path d="M1 6h18"/></svg>`;
const NO_CARD_ICON = html`<svg viewBox="0 0 20 16" aria-hidden="true"><rect x="1" y="1.5" width="18" height="13" rx="2.5"/><path d="M1 6h18M3 15.5 17 .5"/></svg>`;

export const cardBadge = (o: Offer) => html`<span class="card card-${o.card.value}">${o.card.value === 'unknown' ? null : o.card.value === 'not-required' ? NO_CARD_ICON : CARD_ICON}${CARD[o.card.value]}</span>`;

export function layout(page: Page, ctx: Context): string {
  const depth = page.path.split('/').length - 1;
  // The 404 page is served at any address, so its links cannot be relative.
  const root = page.path === '404.html' ? '/' : depth ? '../'.repeat(depth) : './';
  const url = `${SITE}/${page.path}`;
  return html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${page.title}</title>
<meta name="description" content="${page.description}">
${page.index === false ? html`<meta name="robots" content="noindex">` : html`<link rel="canonical" href="${url}">`}
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#f4f7f6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0b1512" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${PROJECT.displayName}">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${url}">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/style.css?v=${ctx.version}">
${['stale', ...(page.scripts ?? [])].map((s) => html`<script type="module" src="${root}assets/${s}.js?v=${ctx.version}"></script>`)}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><nav class="wrap" aria-label="Main"><a class="brand" href="${root}">${MARK}${PROJECT.displayName}</a><div><a href="${root}agents/">Agents</a><a href="${root}checks/">Checks</a></div></nav></header>
<main id="main" class="wrap">
${page.body}
</main>
<footer class="wrap"><p>Limits were read from official pages, last on ${time(ctx.updated)}. Providers change them without notice, so open the source before you depend on one. ${PROJECT.displayName} is not connected to any provider listed.</p><p><a href="${root}data/offers.json">Data as JSON</a> <a href="${root}llms.txt">llms.txt</a> <a href="${REPO_URL}">GitHub</a> <a href="${REPO_URL}/issues/new">Suggest an offer</a> <a href="https://akalstack.com">Made by Akalstack</a></p></footer>
</body>
</html>
`.value;
}

/** "gpt-oss-120b and 3 more" for a long list of models. */
const few = (list = '') => { const [first, ...rest] = list.split(', '); return rest.length > 1 ? `${first} and ${rest.length} more` : list; };

function bigLimit(l: Limit): Safe {
  const t = limitText(l);
  // "5 requests a minute" does not need "Requests" again.
  const repeated = 'unit' in l && l.metric.toLowerCase() === l.unit.toLowerCase();
  const about = [t.per, repeated ? '' : lower(l.metric), few(l.applies)].filter(Boolean).join(', ');
  return html`<div class="amount${'unpublished' in l ? ' none' : ''}"><strong>${t.amount}</strong> <span>${about}</span></div>`;
}

export function row(o: Offer, ctx: Context, root: string, level: 2 | 3 = 3): Safe {
  const stale = isStale(o.checkedAt, PROJECT.staleAfterDays, ctx.now);
  const title = html`<a href="${root}o/${o.id}/">${o.name}</a>`;
  const top = headline(o);
  return html`<li class="row" id="offer-${o.id}" data-id="${o.id}" data-kind="${o.kind}" data-categories="${o.categories.join(' ')}" data-card="${o.card.value}" data-commercial="${o.commercialUse.value}">
<div class="what">${level === 2 ? html`<h2>${title}</h2>` : html`<h3>${title}</h3>`}<p>${o.summary}</p><p class="tags"><span>${KINDS[o.kind as KindId]}${o.expires ? html`: ${lower(o.expires)}` : null}</span>${o.notice ? html`<span class="warn">${o.notice.text}</span>` : null}<span class="warn" data-stale="${o.checkedAt}"${stale ? null : html` hidden`}>Check is out of date</span></p></div>
${bigLimit(top[0]!)}${top[1] ? bigLimit(top[1]) : html`<div class="amount"></div>`}
<div class="badge">${cardBadge(o)}</div></li>`;
}

export function home(ctx: Context): string {
  const option = (value: string, label: string) => html`<option value="${value}">${label}</option>`;
  const noCard = ctx.offers.filter((o) => o.card.value === 'not-required').length;
  const groups = ctx.categories.map((c) => ({ ...c, offers: ctx.offers.filter((o) => o.categories[0] === c.id).sort(byKind) })).filter((g) => g.offers.length);
  const index = new Safe(JSON.stringify(ctx.offers.map(toEntry)).replace(/</g, '\\u003c'));
  const body = html`<section class="hero"><h1>${PROJECT.tagline}</h1><p class="lead">${ctx.offers.length} offers from cloud, AI and developer services. Every limit comes from the provider's own page, with a link and the date we read it.</p>
<form id="filters" class="filters" role="search" hidden>
<label class="search">What do you need?<input type="search" name="q" placeholder="text to speech, no card" autocomplete="off" enterkeyhint="search"></label>
<label>Category<select name="category">${option('', 'Everything')}${ctx.categories.map((c) => option(c.id, `${c.label} (${c.count})`))}</select></label>
<label>Kind<select name="kind">${option('', 'Any kind')}${Object.entries(KINDS).map(([id, label]) => option(id, label))}</select></label>
<div class="checks"><label class="check"><input type="checkbox" name="nocard" value="1">No card needed (${noCard})</label><label class="check"><input type="checkbox" name="commercial" value="1">Hide offers that limit commercial use</label><button type="reset">Clear</button></div>
</form></section>
<p id="count" role="status">${ctx.offers.length} offers</p>
<p id="empty" hidden>Nothing matches. Use fewer words, or clear a filter. Missing a free tier? <a href="${REPO_URL}/issues/new">Suggest it on GitHub</a>.</p>
<ol class="rows" id="results" hidden></ol>
<div id="groups">${groups.map((g) => html`<section class="group"><h2 id="${g.id}"><a href="c/${g.id}/">${g.label}</a></h2><ol class="rows">${g.offers.map((o) => row(o, ctx, './'))}</ol></section>`)}</div>
<section id="gone"><h2>No longer free</h2><p class="lead">These still appear in older lists.</p><ul class="gone">${ctx.gone.map((g) => html`<li><h3>${g.name}</h3><p>${g.text} <a href="${g.url}" rel="noopener">${g.title}</a></p></li>`)}</ul></section>
<script type="application/json" id="index">${index}</script>`;
  return layout({ path: '', title: 'Freesources: free tiers and free credits with real limits', description: `${ctx.offers.length} free tiers and free credits for people and AI agents: AI models, hosting, databases, storage and more. Exact limits, official sources, and whether you need a card.`, body, scripts: ['browse'] }, ctx);
}

export function category(id: CategoryId, ctx: Context): string {
  const label = CATEGORIES[id];
  const offers = ctx.offers.filter((o) => o.categories.includes(id)).sort((a, b) => Number(b.categories[0] === id) - Number(a.categories[0] === id) || byKind(a, b));
  const body = html`<nav class="crumbs" aria-label="Breadcrumb"><a href="../../">All offers</a></nav><h1>Free ${lower(label)}</h1><p class="lead">${offers.length} ${offers.length === 1 ? 'offer' : 'offers'} with limits from official pages. <a href="../../?category=${id}">Search and filter these</a></p><ol class="rows">${offers.map((o) => row(o, ctx, '../../', 2))}</ol>`;
  return layout({ path: `c/${id}/`, title: `Free ${label}: limits compared | ${PROJECT.displayName}`, description: cut(`Free tiers and credits for ${label}: ${offers.slice(0, 6).map((o) => o.name).join(', ')}. Exact limits with official sources.`, 158), body }, ctx);
}

function reportUrl(o: Offer): string {
  const body = `Offer: ${o.name} (${o.id})\nPage: ${SITE}/o/${o.id}/\n\nWhich limit is wrong?\n\nWhat is it now?\n\nLink to the official page that says so:\n`;
  return `${REPO_URL}/issues/new?${new URLSearchParams({ title: `Wrong limit: ${o.name}`, body })}`;
}

export function offerPage(o: Offer, ctx: Context): string {
  const root = '../../';
  const stale = isStale(o.checkedAt, PROJECT.staleAfterDays, ctx.now);
  const source = (key: string, quote?: string) => html`<a href="${o.sources[key]!.url}" rel="noopener">${o.sources[key]!.title}</a>${quote ? html`<q>${quote.replace(/\*\*|`/g, '').replace(/\s*\|\s*/g, ' | ')}</q>` : null}`;
  const has = (f: (l: Limit) => unknown) => o.limits.some(f);
  const [applies, scope, resets] = [has((l) => l.applies), has((l) => l.scope), has((l) => l.resets)];
  const cell = (label: string, value: Safe | string | undefined) => html`<td role="cell" data-label="${label}"${value ? null : html` class="empty"`}>${value ?? ''}</td>`;
  const head = (label: string) => html`<th role="columnheader" scope="col">${label}</th>`;
  const fact = (key: FactKey) => {
    const f = o[key];
    return html`<div><dt>${FACTS[key].label}</dt><dd><strong class="fact-${key}-${f.value}">${factText(o, key)}</strong>${f.note ? html`<span>${f.note}</span>` : null}${'quote' in f ? html`<span>${source(f.source)}</span>` : null}</dd></div>`;
  };
  const similar = ctx.offers.filter((x) => x !== o && x.categories.includes(o.categories[0]!)).sort((a, b) => Number(b.categories[0] === o.categories[0]) - Number(a.categories[0] === o.categories[0])).slice(0, 4);
  const main = o.categories[0] as CategoryId;
  const body = html`<nav class="crumbs" aria-label="Breadcrumb"><a href="${root}">All offers</a> / <a href="${root}c/${main}/">${CATEGORIES[main]}</a></nav>
<header class="offer-head"><h1>${o.name}</h1><p class="lead">${o.summary}</p>
<p class="facts-line">${cardBadge(o)}<span>${KINDS[o.kind as KindId]}</span>${o.expires ? html`<span>${o.expires}</span>` : null}<span>By ${o.provider}</span></p>
<p class="actions"><a class="button" href="${o.signupUrl}" rel="noopener">Open ${o.provider}</a><span class="checked">Checked ${time(o.checkedAt)}</span></p></header>
<p class="notice" data-stale="${o.checkedAt}"${stale ? null : html` hidden`}><strong>This check is out of date.</strong> We last read the official pages <span data-age>${ageInDays(o.checkedAt, ctx.now)}</span> days ago. Open the source before you rely on a limit.</p>
${o.notice ? html`<p class="notice"><strong>${o.notice.text}</strong> ${source(o.notice.source)}</p>` : null}
<section aria-labelledby="limits"><h2 id="limits">Limits</h2>
<table role="table"><thead role="rowgroup"><tr role="row">${head('What')}${head('Free amount')}${applies ? head('Applies to') : null}${scope ? head('Counted per') : null}${resets ? head('Resets') : null}${head('Official source')}</tr></thead>
<tbody role="rowgroup">${o.limits.map((l) => html`<tr role="row"><th role="rowheader" scope="row">${l.metric}</th>${cell('Free amount', html`<strong>${limitLine(l)}</strong>${l.note ? html`<span>${l.note}</span>` : null}${'unpublished' in l && l.seeUrl ? html`<span><a href="${l.seeUrl}" rel="noopener">See yours after signing in</a></span>` : null}`)}${applies ? cell('Applies to', l.applies) : null}${scope ? cell('Counted per', l.scope) : null}${resets ? cell('Resets', l.resets) : null}${cell('Official source', source(l.source, l.quote))}</tr>`)}</tbody></table>
<p class="report"><a href="${reportUrl(o)}">Report a wrong limit</a></p></section>
<div class="columns"><section aria-labelledby="rules"><h2 id="rules">Before you sign up</h2><dl>${(['card', 'phone', 'commercialUse', 'trainsOnData', 'atLimit'] as const).map(fact)}${o.region ? html`<div><dt>Region</dt><dd><strong>${o.region.text}</strong><span>${source(o.region.source)}</span></dd></div>` : null}</dl></section>
<div>${o.caveats.length ? html`<section aria-labelledby="know"><h2 id="know">Good to know</h2><ul class="bullets">${o.caveats.map((c) => html`<li>${caveatText(c)}${typeof c === 'string' ? null : html` <a href="${o.sources[c.source]!.url}" rel="noopener">Source</a>`}</li>`)}</ul></section>` : null}
<section aria-labelledby="agent"><h2 id="agent">Use it from code or an agent</h2>${o.agent.env.length ? html`<p>Usual environment ${o.agent.env.length === 1 ? 'variable' : 'variables'}: ${o.agent.env.map((e, i) => html`${i ? ', ' : null}<code>${e}</code>`)}</p>` : null}${o.agent.example ? html`<div class="code"><pre><code id="example">${o.agent.example}</code></pre><button type="button" data-copy="example" hidden>Copy</button></div>` : null}<p><a href="${o.agent.docs}" rel="noopener">Read the docs</a></p><p><a href="${root}data/offers/${o.id}.json">This page as JSON</a></p></section></div></div>
${similar.length ? html`<section><h2>More in ${CATEGORIES[main]}</h2><ol class="rows">${similar.map((x) => row(x, ctx, root))}</ol></section>` : null}`;
  const first = headline(o).map((l) => `${limitLine(l)} (${l.metric.toLowerCase()})`).join(', ');
  return layout({ path: `o/${o.id}/`, title: `${o.name}: free limits | ${PROJECT.displayName}`, description: cut(`${o.summary} ${first}. ${CARD[o.card.value]}. Checked ${day(o.checkedAt)}.`, 158), body, scripts: ['setup'] }, ctx);
}

const NPX = `npx -y ${PROJECT.npm}`;
const SETUPS: { id: string; label: string; steps: { title: string; code: string }[] }[] = [
  { id: 'claude', label: 'Claude Code', steps: [{ title: 'Skill', code: `npx skills add ${PROJECT.repo} -a claude-code` }, { title: 'Or MCP server', code: `claude mcp add --scope user ${PROJECT.name} -- ${NPX}` }] },
  { id: 'codex', label: 'Codex', steps: [{ title: 'Skill', code: `npx skills add ${PROJECT.repo} -a codex` }, { title: 'Or MCP server', code: `codex mcp add ${PROJECT.name} -- ${NPX}` }] },
  { id: 'cursor', label: 'Cursor', steps: [{ title: 'Add to ~/.cursor/mcp.json', code: JSON.stringify({ mcpServers: { [PROJECT.name]: { command: 'npx', args: ['-y', PROJECT.npm] } } }, null, 2) }] },
  { id: 'other', label: 'Other', steps: [{ title: 'Command for any MCP client', code: NPX }, { title: 'Or read the data', code: `curl ${SITE}/data/offers.json` }] },
];

export function agents(ctx: Context): string {
  const body = html`<h1>Give your agent the real limits</h1>
<p class="lead">An agent's memory of free tiers is old. ${PROJECT.displayName} lets it look up the current limit, with the source and the date, before it answers. No account and no key.</p>
<section class="setup" aria-label="Set up"><div data-tabs><div role="tablist" aria-label="Your agent" hidden>${SETUPS.map((s) => html`<button type="button" role="tab" id="tab-${s.id}" aria-controls="panel-${s.id}">${s.label}</button>`)}</div>
${SETUPS.map((s) => html`<div role="tabpanel" id="panel-${s.id}" aria-labelledby="tab-${s.id}"><h2 class="panel-name">${s.label}</h2>${s.steps.map((step, i) => html`<div class="step"><h3>${step.title}</h3><div class="code"><pre><code id="${s.id}-${i}">${step.code}</code></pre><button type="button" data-copy="${s.id}-${i}" hidden>Copy</button></div></div>`)}</div>`)}</div></section>
<section><h2>What it can ask</h2><dl class="tools"><div><dt><code>find_free_offer</code></dt><dd>Find an offer by need, such as "free text to speech API, no card".</dd></div><div><dt><code>get_offer</code></dt><dd>Every limit of one offer, with the official words behind it.</dd></div><div><dt><code>compare_offers</code></dt><dd>Two to six offers side by side.</dd></div></dl></section>
<section><h2>What it answers</h2><p>Each answer carries the source URL and the day we checked it. If the check is older than ${PROJECT.staleAfterDays} days, the answer says so. When a provider does not publish a number, the answer says "Not published" instead of guessing.</p></section>`;
  return layout({ path: 'agents/', title: `Free tier lookup for AI agents: skill and MCP server | ${PROJECT.displayName}`, description: 'Let Claude Code, Codex, Cursor and other agents look up free tiers with exact limits, official sources and check dates. No account or key.', body, scripts: ['setup'] }, ctx);
}

export function checks(ctx: Context): string {
  const limits = ctx.offers.flatMap((o) => o.limits);
  const none = limits.filter((l) => 'unpublished' in l).length;
  const body = html`<h1>How we check limits</h1>
<div class="prose"><p class="lead">Free tiers change quietly. This is what we do about it.</p>
<h2>One source for each limit</h2><p>All ${limits.length} limits link to the provider's own page and keep the exact words that state them. Blog posts and other lists do not count.</p>
<h2>No guesses</h2><p>Some providers show a limit only after you sign in, or not at all. ${none} limits here say "Not published" for that reason. "Not stated" means we did not find an official answer, so do not read it as a yes or a no.</p>
<h2>A machine looks, a person decides</h2><p>Every week a script opens each official page and looks for those exact words. If they are gone, it opens a report on GitHub. It never changes a number, because it cannot know what a new number means. A person reads the page and updates it.</p>
<h2>Old checks are marked</h2><p>If nobody has confirmed an offer for ${PROJECT.staleAfterDays} days, its page and every agent answer say the check is out of date.</p>
<h2>What we list</h2><p>Real offers from the provider: free plans, free credits, extras in a paid plan, and programs for students, open source and startups. We do not list ways around a limit, shared keys or repeated trials.</p>
<h2>Found a mistake?</h2><p>Each offer page has a "Report a wrong limit" link. You need a GitHub account.</p></div>`;
  return layout({ path: 'checks/', title: `How we check free tier limits | ${PROJECT.displayName}`, description: 'Every limit links to an official page, is checked by a weekly script, and is marked when the check is out of date. Numbers are never guessed.', body }, ctx);
}

export const notFound = (ctx: Context) => layout({ path: '404.html', title: `Page not found | ${PROJECT.displayName}`, description: 'This page does not exist.', index: false, body: html`<h1>Page not found</h1><p class="lead">The offer may have been renamed or ended. <a href="/">Search all offers</a>.</p>` }, ctx);

export function llmsTxt(ctx: Context): string {
  return `# ${PROJECT.displayName}

> ${ctx.offers.length} free tiers and free credits from real services, for people and AI agents. Every limit was read from the provider's own page and has a source URL and a check date.

Data last checked ${ctx.updated}. Plain JSON, no key needed.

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
${ctx.categories.map((c) => `\n## ${c.label}\n\n${ctx.offers.filter((o) => o.categories[0] === c.id).map((o) => `- [${o.name}](${SITE}/o/${o.id}/): ${headline(o).map((l) => `${limitLine(l)} (${l.metric.toLowerCase()})`).join(', ')}. ${CARD[o.card.value]}.`).join('\n')}`).filter((s) => s.includes('- [')).join('\n')}

## No longer free

${ctx.gone.map((g) => `- ${g.name}: ${g.text} Source: ${g.url}`).join('\n')}
`;
}
