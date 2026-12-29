import { CATEGORIES, KINDS, PROJECT, REPO_URL, type CategoryId, type KindId } from '../core/config.ts';
import { caveatText, type Gone, type Limit, type Offer } from '../core/schema.ts';
import { toEntry } from '../core/search.ts';
import { ageInDays, isStale } from '../core/stale.ts';
import { CARD, FACTS, factText, headline, limitLine, limitText, type FactKey } from '../core/view.ts';
import { html, Safe } from './html.ts';
import { icon, iconShapes, providerIcon, type IconName } from './icons.ts';

export const SITE = PROJECT.siteUrl;
export interface Context { offers: Offer[]; gone: Gone[]; categories: { id: CategoryId; label: string; count: number }[]; updated: string; now: Date; version: string }
interface Page { path: string; title: string; description: string; body: Safe; scripts?: string[]; wide?: boolean; index?: boolean }

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const time = (iso: string) => html`<time datetime="${iso}">${day(iso)}</time>`;
/** Lower case, unless the word is an acronym or a product name. */
const lower = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0]!.toLowerCase() + s.slice(1) : s);
const KIND_ORDER = Object.keys(KINDS);
const byKind = (a: Offer, b: Offer) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind);
const cut = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, s.lastIndexOf(' ', max - 1))}…`);

/** A glass filled to a line: how much you get before it is full. */
const MARK = html`<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><path class="fill" d="M7.9 13h16.2l-1.3 12.8a2.2 2.2 0 0 1-2.2 2H11.4a2.2 2.2 0 0 1-2.2-2z"/><path class="glass" d="M5.5 3h21l-2.4 23.3A3 3 0 0 1 21.1 29H10.9a3 3 0 0 1-3-2.7z"/><path class="level" d="M8.2 13h15.6"/></svg>`;
export const cardBadge = (o: Offer) => html`<span class="card card-${o.card.value}">${icon(cardIcon(o))}${CARD[o.card.value]}</span>`;
const cardIcon = (o: Offer): IconName => (o.card.value === 'sometimes' ? 'card-required' : `card-${o.card.value}`);

export function layout(page: Page, ctx: Context): string {
  const depth = page.path.split('/').length - 1;
  // The 404 page is served at any address, so its links cannot be relative.
  const root = page.path === '404.html' ? '/' : depth ? '../'.repeat(depth) : './';
  const url = `${SITE}/${page.path}`;
  return html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${page.title}</title>
<meta name="description" content="${page.description}">
${page.index === false ? html`<meta name="robots" content="noindex">` : html`<link rel="canonical" href="${url}">`}
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#fbfdfc" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d1412" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${PROJECT.displayName}">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${PROJECT.displayName}: ${PROJECT.tagline}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}apple-touch-icon.png">
<link rel="preload" href="${root}assets/atkinson-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/style.css?v=${ctx.version}">
<noscript><link rel="stylesheet" href="${root}assets/nojs.css?v=${ctx.version}"></noscript>
${['stale', ...(page.scripts ?? [])].map((s) => html`<script type="module" src="${root}assets/${s}.js?v=${ctx.version}"></script>`)}
</head>
<body>
${iconShapes(page.body.value)}
<a class="skip" href="#main">Skip to content</a>
<header class="top"><nav class="wrap" aria-label="Main"><a class="brand" href="${root}">${MARK}${PROJECT.displayName}</a><div>${[['', 'Offers'], ['agents/', 'Agents'], ['checks/', 'Checks']].map(([path, label]) => html`<a href="${root}${path}"${path === page.path ? html` aria-current="page"` : null}>${label}</a>`)}</div></nav></header>
<main id="main" class="wrap${page.wide ? ' wide' : ''}">
${page.body}
</main>
<footer><div class="wrap"><p>Limits were read from official pages, last on ${time(ctx.updated)}. Providers change them without notice, so open the source before you depend on one. ${PROJECT.displayName} is not connected to any provider listed.</p><p><a href="${root}data/offers.json">Data as JSON</a> <a href="${root}llms.txt">llms.txt</a> <a href="${REPO_URL}">GitHub</a> <a href="${REPO_URL}/issues/new">Suggest an offer</a> <a href="https://akalstack.com">Made by Akalstack</a></p></div></footer>
</body>
</html>
`.value;
}

/** "gpt-oss-120b and 3 more" for a long list of models. */
const few = (list = '') => { const [first, ...rest] = list.split(', '); return rest.length > 1 ? `${first} and ${rest.length} more` : list; };

function amount(l: Limit): Safe {
  const t = limitText(l);
  // "5 requests a minute" does not need "Requests" again.
  const repeated = 'unit' in l && l.metric.toLowerCase() === l.unit.toLowerCase();
  const about = [repeated ? '' : l.metric, few(l.applies)].filter(Boolean).join(', ');
  return html`<div class="amount"><p>${amountText(l)}${t.per ? html` <span class="per">${t.per.replace(/\ba (?=\w)/g, 'a\u00a0')}</span>` : null}</p>${about ? html`<small>${about}</small>` : null}</div>`;
}
const amountText = (l: Limit) => ('unpublished' in l ? html`<strong class="unsaid">${limitText(l).amount}</strong>` : html`<strong>${limitText(l).amount}</strong>`);

export function row(o: Offer, ctx: Context, root: string, level: 2 | 3 = 3): Safe {
  const stale = isStale(o.checkedAt, PROJECT.staleAfterDays, ctx.now);
  const title = html`<a href="${root}o/${o.id}/">${o.name}</a>`;
  return html`<li class="row" id="offer-${o.id}" data-id="${o.id}" data-kind="${o.kind}" data-categories="${o.categories.join(' ')}" data-card="${o.card.value}" data-commercial="${o.commercialUse.value}">
${providerIcon(o.provider, root)}<div class="what">${level === 2 ? html`<h2>${title}</h2>` : html`<h3>${title}</h3>`}<p>${o.summary}</p>${o.notice ? html`<p class="flag">${icon('warning')}<span>${o.notice.text}</span></p>` : null}<p class="flag" data-stale="${o.checkedAt}"${stale ? null : html` hidden`}>${icon('warning')}<span>Check is out of date</span></p></div>
<div class="amounts">${headline(o).map(amount)}</div>
<div class="terms">${cardBadge(o)}<span>${KINDS[o.kind as KindId]}${o.expires ? html`: ${lower(o.expires)}` : null}</span></div></li>`;
}

const categoryLinks = (ctx: Context, root: string, current?: CategoryId) => html`<ul class="cats">${ctx.categories.map((c) => html`<li><a href="${root}c/${c.id}/"${c.id === current ? html` aria-current="page"` : null}>${icon(c.id)}${c.label}<span>${c.count}</span></a></li>`)}</ul>`;

export function home(ctx: Context): string {
  const noCard = ctx.offers.filter((o) => o.card.value === 'not-required').length;
  const groups = ctx.categories.map((c) => ({ ...c, offers: ctx.offers.filter((o) => o.categories[0] === c.id).sort(byKind) })).filter((g) => g.offers.length);
  const index = new Safe(JSON.stringify(ctx.offers.map(toEntry)).replace(/</g, '\\u003c'));
  const names = new Map(ctx.offers.map((o) => [o.id, o.name]));
  const pick = (name: string, value: string, label: string, n?: number, type: 'radio' | 'checkbox' = 'radio', shape?: IconName) => html`<label class="pick"><input type="${type}" name="${name}" value="${value}" form="filters"${type === 'radio' && !value ? html` checked` : null}>${shape ? icon(shape) : null}<span>${label}</span>${n === undefined ? null : html`<small>${n}</small>`}</label>`;
  const body = html`<section class="hero"><h1>${PROJECT.tagline}</h1><p class="lead">${ctx.offers.length} offers from cloud, AI and developer services. Every limit comes from the provider's own page, with a link and the date we read it.</p></section>
<form id="filters" class="bar needs-js" role="search" autocomplete="off"><label class="search">${icon('search')}<span class="sr">What do you need?</span><input type="search" name="q" placeholder="Try: text to speech, no card" enterkeyhint="search" autocapitalize="none" aria-keyshortcuts="/"><kbd aria-hidden="true">/</kbd></label><button type="button" id="open-sheet" aria-haspopup="dialog">${icon('filters')}Filters<b id="active" hidden></b></button></form>
<div class="split"><aside class="side" aria-label="Filters and categories"><div id="side" class="needs-js"><div id="panel" class="panel">
<fieldset><legend>Terms</legend>${pick('nocard', '1', 'No card needed', noCard, 'checkbox')}${pick('commercial', '1', 'Hide offers that limit commercial use', undefined, 'checkbox')}</fieldset>
<fieldset><legend>Kind</legend>${pick('kind', '', 'Any kind')}${Object.entries(KINDS).map(([id, label]) => pick('kind', id, label))}</fieldset>
<fieldset id="categories"><legend>Category</legend>${pick('category', '', 'Everything', ctx.offers.length, 'radio', 'scope')}${ctx.categories.map((c) => pick('category', c.id, c.label, c.count, 'radio', c.id))}</fieldset>
</div></div><nav class="without-js" aria-label="Categories">${categoryLinks(ctx, './')}</nav></aside>
<div class="list" id="list">
<div class="status"><p id="count" role="status"><strong>${ctx.offers.length} offers</strong></p><ul id="chips" class="chips" aria-label="Filters that are on" hidden></ul></div>
<div id="empty" class="empty" hidden><h2>No offers match</h2><p>Use fewer words, or turn a filter off. If a free tier is missing, <a href="${REPO_URL}/issues/new">suggest it on GitHub</a>.</p><p class="actions"><button type="button" id="keep-words" hidden></button><button type="reset" form="filters">Clear everything</button></p></div>
<ol class="rows" id="results" hidden></ol>
<div id="groups">${groups.map((g) => html`<section class="group"><h2 id="${g.id}"><a href="c/${g.id}/">${icon(g.id)}${g.label}</a></h2><ol class="rows">${g.offers.map((o) => row(o, ctx, './'))}</ol></section>`)}</div>
<section id="gone"><h2>No longer free</h2><p class="lead">Older lists still show these.</p><ul class="gone">${ctx.gone.map((g) => html`<li data-find="${[g.name, g.provider, ...g.keywords].join(' ').toLowerCase()}"><h3>${g.name}</h3><p>${g.text}</p><p><a href="${g.url}" rel="noopener">${g.title}</a></p>${g.instead.length ? html`<p>Look at instead: ${g.instead.map((id, i) => html`${i ? ', ' : null}<a href="o/${id}/">${names.get(id) ?? id}</a>`)}</p>` : null}</li>`)}</ul></section>
</div></div>
<dialog id="sheet" aria-labelledby="sheet-title"><div class="sheet-head"><h2 id="sheet-title">Filters</h2><button type="button" id="close-sheet" class="plain" aria-label="Close filters">${icon('close')}</button></div><div id="sheet-body"></div><div class="sheet-foot"><button type="reset" form="filters">Clear</button><button type="button" id="show" class="button">Show ${ctx.offers.length} offers</button></div></dialog>
<script type="application/json" id="index">${index}</script>`;
  return layout({ path: '', wide: true, title: 'Freesources: free tiers and free credits with real limits', description: `${ctx.offers.length} free tiers and free credits for people and AI agents: AI models, hosting, databases, storage and more. Exact limits, official sources, and whether you need a card.`, body, scripts: ['browse'] }, ctx);
}

export function category(id: CategoryId, ctx: Context): string {
  const label = CATEGORIES[id];
  const offers = ctx.offers.filter((o) => o.categories.includes(id)).sort((a, b) => Number(b.categories[0] === id) - Number(a.categories[0] === id) || byKind(a, b));
  const body = html`<nav class="crumbs" aria-label="Breadcrumb"><a href="../../">All offers</a></nav><div class="hero"><h1>Free ${lower(label)}</h1><p class="lead">${offers.length} ${offers.length === 1 ? 'offer' : 'offers'} with limits from official pages.<span class="needs-js"> <a href="../../?category=${id}">Search and filter these</a></span></p></div>
<div class="split"><ol class="rows">${offers.map((o) => row(o, ctx, '../../', 2))}</ol><nav class="side" aria-labelledby="cats"><h2 id="cats">Categories</h2>${categoryLinks(ctx, '../../', id)}</nav></div>`;
  return layout({ path: `c/${id}/`, wide: true, title: `Free ${label}: limits compared | ${PROJECT.displayName}`, description: cut(`Free tiers and credits for ${label}: ${offers.slice(0, 6).map((o) => o.name).join(', ')}. Exact limits with official sources.`, 158), body }, ctx);
}

function reportUrl(o: Offer): string {
  const body = `Offer: ${o.name} (${o.id})\nPage: ${SITE}/o/${o.id}/\n\nWhich limit is wrong?\n\nWhat is it now?\n\nLink to the official page that says so:\n`;
  return `${REPO_URL}/issues/new?${new URLSearchParams({ title: `Wrong limit: ${o.name}`, body })}`;
}

const factIcon = (o: Offer, key: FactKey): IconName => (key === 'card' ? cardIcon(o) : ({ phone: 'phone', commercialUse: 'commercial', trainsOnData: 'training', atLimit: 'limit' } as const)[key]);
const codeBox = (id: string, title: Safe, code: string) => html`<div class="code"><div class="code-head">${title}<button type="button" class="needs-js" data-copy="${id}">Copy</button></div><pre><code id="${id}">${code}</code></pre></div>`;

export function offerPage(o: Offer, ctx: Context): string {
  const root = '../../';
  const stale = isStale(o.checkedAt, PROJECT.staleAfterDays, ctx.now);
  const source = (key: string, quote?: string) => html`<a class="src" href="${o.sources[key]!.url}" rel="noopener">${icon('source')}${o.sources[key]!.title}</a>${quote ? html`<q>${quote.replace(/\*\*|`/g, '').replace(/\s*\|\s*/g, ' | ')}</q>` : null}`;
  // A column that says the same on every line is said once above the table instead.
  const column = (f: (l: Limit) => string | undefined) => {
    const values = o.limits.map(f);
    const shared = values.length > 1 && values[0] && values.every((v) => v === values[0]) ? values[0] : undefined;
    return { shared, shown: !shared && values.some(Boolean) };
  };
  const [scope, resets] = [column((l) => l.scope), column((l) => l.resets)];
  const columns = 2 + Number(scope.shown) + Number(resets.shown);
  // Several limits of one model often come from one line on the page, so they share its name and source.
  const runs: Limit[][] = [];
  for (const l of o.limits) {
    const last = runs.at(-1);
    if (last && l.applies && l.applies === last[0]!.applies && l.source === last[0]!.source && l.quote === last[0]!.quote) last.push(l);
    else runs.push([l]);
  }
  const cell = (label: string, value: Safe | string | undefined, name: string) => html`<td role="cell" data-label="${label}" class="${name}${value ? '' : ' empty'}">${value ?? ''}</td>`;
  const head = (label: string) => html`<th role="columnheader" scope="col">${label}</th>`;
  const line = (l: Limit, inRun: boolean) => html`<tr role="row"><th role="rowheader" scope="row">${l.metric}${!inRun && l.applies ? html`<span>${l.applies}</span>` : null}</th>${cell('Free amount', html`${'unpublished' in l ? amountText(l) : html`<strong>${limitLine(l)}</strong>`}${l.note ? html`<span>${l.note}</span>` : null}${'unpublished' in l && l.seeUrl ? html`<span><a href="${l.seeUrl}" rel="noopener">See yours after signing in</a></span>` : null}`, 'free')}${scope.shown ? cell('Counted per', l.scope, 'extra') : null}${resets.shown ? cell('Resets', l.resets, 'extra') : null}${inRun ? null : cell('Official source', source(l.source, l.quote), 'source')}</tr>`;
  const run = (ls: Limit[]) => ls.length === 1 ? html`<tbody role="rowgroup">${line(ls[0]!, false)}</tbody>` : html`<tbody role="rowgroup" class="run"><tr role="row"><th role="rowheader" scope="rowgroup" colspan="${columns}">${ls[0]!.applies}</th><td role="cell" class="source" rowspan="${ls.length + 1}">${source(ls[0]!.source, ls[0]!.quote)}</td></tr>${ls.map((l) => line(l, true))}</tbody>`;
  const fact = (key: FactKey) => {
    const f = o[key];
    return html`<div><dt>${icon(factIcon(o, key))}${FACTS[key].label}</dt><dd><strong class="${f.value === 'unknown' ? 'unsaid' : `fact-${key}-${f.value}`}">${factText(o, key)}</strong>${f.note ? html`<span>${f.note}</span>` : null}${'quote' in f ? html`<span>${source(f.source)}</span>` : null}</dd></div>`;
  };
  const brief = (label: string, key: FactKey) => html`<div><dt>${icon(factIcon(o, key))}${label}</dt><dd><span class="${o[key].value === 'unknown' ? 'unsaid' : `fact-${key}-${o[key].value}`}">${factText(o, key)}</span></dd></div>`;
  const similar = ctx.offers.filter((x) => x !== o && x.categories.includes(o.categories[0]!)).sort((a, b) => Number(b.categories[0] === o.categories[0]) - Number(a.categories[0] === o.categories[0])).slice(0, 4);
  const main = o.categories[0] as CategoryId;
  const body = html`<nav class="crumbs" aria-label="Breadcrumb"><a href="${root}">All offers</a> / <a href="${root}c/${main}/">${CATEGORIES[main]}</a></nav>
<header class="offer-head">${providerIcon(o.provider, root, false)}<div><h1>${o.name}</h1><p class="lead">${o.summary}</p></div></header>
<p class="notice" data-stale="${o.checkedAt}"${stale ? null : html` hidden`}><strong>This check is out of date.</strong> We last read the official pages <span data-age>${ageInDays(o.checkedAt, ctx.now)}</span> days ago. Open the source before you rely on a limit.</p>
${o.notice ? html`<p class="notice"><strong>${o.notice.text}</strong> ${source(o.notice.source)}</p>` : null}
<section class="answer" aria-label="In short"><div class="amounts">${headline(o).map(amount)}${o.limits.length > headline(o).length ? html`<p class="more"><a href="#limits">See all ${o.limits.length} limits</a></p>` : null}</div>
<dl>${brief('Card', 'card')}${brief('At the limit', 'atLimit')}${brief('Commercial use', 'commercialUse')}<div><dt>${icon('kind')}Kind</dt><dd>${KINDS[o.kind as KindId]}${o.expires ? html`<span>${o.expires}</span>` : null}</dd></div></dl>
<div class="go"><a class="button" href="${o.signupUrl}" rel="noopener">Open ${o.provider}</a><p class="checked">${icon('checked')}Checked ${time(o.checkedAt)}</p></div></section>
<section aria-labelledby="limits"><h2 id="limits">Limits</h2>${scope.shared || resets.shared ? html`<p class="shared">${scope.shared ? html`<span>${icon('scope')}Counted per ${scope.shared}</span>` : null}${resets.shared ? html`<span>${icon('resets')}Resets: ${lower(resets.shared)}</span>` : null}</p>` : null}
<table role="table"><thead role="rowgroup"><tr role="row">${head('What')}${head('Free amount')}${scope.shown ? head('Counted per') : null}${resets.shown ? head('Resets') : null}${head('Official source')}</tr></thead>
${runs.map(run)}</table>
<p class="report">Read on the provider's own pages on ${time(o.checkedAt)}. <a href="${reportUrl(o)}">Report a wrong limit</a></p></section>
<div class="columns"><section aria-labelledby="rules"><h2 id="rules">Before you sign up</h2><dl>${(['card', 'phone', 'commercialUse', 'trainsOnData', 'atLimit'] as const).map(fact)}${o.region ? html`<div><dt>${icon('region')}Region</dt><dd><strong>${o.region.text}</strong><span>${source(o.region.source)}</span></dd></div>` : null}</dl></section>
<div>${o.caveats.length ? html`<section aria-labelledby="know"><h2 id="know">Good to know</h2><ul class="bullets">${o.caveats.map((c) => html`<li>${caveatText(c)}${typeof c === 'string' ? null : html` <a href="${o.sources[c.source]!.url}" rel="noopener">Source</a>`}</li>`)}</ul></section>` : null}
<section aria-labelledby="agent"><h2 id="agent">Use it from code or an agent</h2>${o.agent.env.length ? html`<p>Usual environment ${o.agent.env.length === 1 ? 'variable' : 'variables'}: ${o.agent.env.map((e, i) => html`${i ? ', ' : null}<code>${e}</code>`)}</p>` : null}${o.agent.example ? codeBox('example', html`Example`, o.agent.example) : null}<p class="links"><a href="${o.agent.docs}" rel="noopener">Read the docs</a><a href="${root}data/offers/${o.id}.json">This page as JSON</a></p></section></div></div>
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
  const body = html`<div class="hero"><h1>Give your agent the real limits</h1>
<p class="lead">An agent's memory of free tiers is old. ${PROJECT.displayName} lets it look up the current limit, with the source and the date, before it answers. No account and no key.</p></div>
<div class="columns agents"><section class="setup" aria-labelledby="setup"><h2 id="setup">Set it up</h2><p>Use the skill or the MCP server, not both.</p><div data-tabs><div role="tablist" class="needs-js" aria-label="Your agent">${SETUPS.map((s, i) => html`<button type="button" role="tab" id="tab-${s.id}" aria-controls="panel-${s.id}" aria-selected="${String(!i)}">${s.label}</button>`)}</div>
${SETUPS.map((s, n) => html`<div role="tabpanel" id="panel-${s.id}" aria-labelledby="tab-${s.id}"${n ? html` hidden` : null}><h3 class="without-js">${s.label}</h3>${s.steps.map((step, i) => codeBox(`${s.id}-${i}`, html`<h4>${step.title}</h4>`, step.code))}</div>`)}</div></section>
<div><section><h2>What it can ask</h2><dl class="tools"><div><dt><code>find_free_offer</code></dt><dd>Find an offer by need, such as "free text to speech API, no card".</dd></div><div><dt><code>get_offer</code></dt><dd>Every limit of one offer, with the official words behind it.</dd></div><div><dt><code>compare_offers</code></dt><dd>Two to six offers side by side.</dd></div></dl></section>
<section><h2>What it answers</h2><p>Each answer carries the source URL and the day we checked it. If the check is older than ${PROJECT.staleAfterDays} days, the answer says so. When a provider does not publish a number, the answer says "Not published" instead of guessing.</p></section></div></div>`;
  return layout({ path: 'agents/', title: `Free tier lookup for AI agents: skill and MCP server | ${PROJECT.displayName}`, description: 'Let Claude Code, Codex, Cursor and other agents look up free tiers with exact limits, official sources and check dates. No account or key.', body, scripts: ['setup'] }, ctx);
}

export function checks(ctx: Context): string {
  const limits = ctx.offers.flatMap((o) => o.limits);
  const none = limits.filter((l) => 'unpublished' in l).length;
  const part = (title: string, text: Safe) => html`<section><h2>${title}</h2><div>${text}</div></section>`;
  const body = html`<div class="hero"><h1>How we check limits</h1><p class="lead">Free tiers change quietly. This is what we do about it.</p></div>
<div class="parts">${part('One source for each limit', html`<p>All ${limits.length} limits link to the provider's own page and keep the exact words that state them. Blog posts and other lists do not count.</p>`)}
${part('No guesses', html`<p>Some answers are missing because the provider does not give them. We mark the gap instead of filling it.</p><dl class="states"><div><dt><span class="unsaid">Not published</span></dt><dd>The provider shows this limit only after you sign in, or not at all. ${none} limits here say this.</dd></div><div><dt><span class="unsaid">Not stated</span></dt><dd>We did not find an official answer. Do not read it as a yes or a no.</dd></div></dl>`)}
${part('A machine looks, a person decides', html`<p>Every week a script opens each official page and looks for those exact words. If they are gone, it opens a report on GitHub. It never changes a number, because it cannot know what a new number means. A person reads the page and updates it.</p>`)}
${part('Old checks are marked', html`<p>If nobody has confirmed an offer for ${PROJECT.staleAfterDays} days, its page and every agent answer say the check is out of date.</p><p class="flag">${icon('warning')}<span>Check is out of date</span></p>`)}
${part('What we list', html`<p>Real offers from the provider: free plans, free credits, extras in a paid plan, and programs for students, open source and startups. We do not list ways around a limit, shared keys or repeated trials.</p>`)}
${part('Found a mistake?', html`<p>Each offer page has a "Report a wrong limit" link. You need a GitHub account.</p>`)}</div>`;
  return layout({ path: 'checks/', title: `How we check free tier limits | ${PROJECT.displayName}`, description: 'Every limit links to an official page, is checked by a weekly script, and is marked when the check is out of date. Numbers are never guessed.', body }, ctx);
}

export const notFound = (ctx: Context) => layout({ path: '404.html', title: `Page not found | ${PROJECT.displayName}`, description: 'This page does not exist.', index: false, body: html`<div class="hero"><h1>Page not found</h1><p class="lead">The offer may have been renamed, or it ended. Search for it, or <a href="/">see all offers</a>.</p></div>
<form class="bar needs-js" role="search" action="/"><label class="search">${icon('search')}<span class="sr">What do you need?</span><input type="search" name="q" placeholder="Try: text to speech, no card" enterkeyhint="search" autocapitalize="none" required></label><button class="button">Search</button></form>` }, ctx);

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
