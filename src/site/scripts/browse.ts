import { readNeed, search, type Entry } from '../../core/search.ts';

const $ = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const form = $<HTMLFormElement>('#filters');
const words = form.elements.namedItem('q') as HTMLInputElement;
const [count, chips, empty, why, results, groups, gone, list, head, active, show, keepWords] = ['#count', '#chips', '#empty', '#empty-why', '#results', '#groups', '#gone', '#list', '#list-head', '#active', '#show', '#keep-words'].map($) as [HTMLElement, ...HTMLElement[]] & HTMLElement[];
const sheet = $<HTMLDialogElement>('#sheet');
const entries = JSON.parse($('#index').textContent!) as Entry[];
const rows = [...groups!.querySelectorAll<HTMLLIElement>('.row')];
const homes = rows.map((row) => row.parentElement!);
const byId = new Map(rows.map((row) => [row.dataset.id!, row]));
type Filter = HTMLInputElement | HTMLSelectElement;
const inputs = [...form.elements].filter((el): el is Filter => el !== words && (el instanceof HTMLInputElement || el instanceof HTMLSelectElement));
const isOn = (input: Filter) => !!input.value && (input instanceof HTMLSelectElement || input.checked);
const labelOf = (input: Filter) => (input instanceof HTMLSelectElement ? input.selectedOptions[0]! : input.closest('label')!.querySelector('[data-label]')!).textContent!;
const offers = (n: number) => `${n} ${n === 1 ? 'offer' : 'offers'}`;

// An address with an unknown option falls back to the first one, "all".
for (const [key, value] of new URLSearchParams(location.search)) {
  if (key === 'q') words.value = value;
  else for (const input of inputs) if (input.name === key) {
    if (input instanceof HTMLInputElement) input.checked ||= input.value === value;
    else if ([...input.options].some((option) => option.value === value)) input.value = value;
  }
}

const turnOff = (input: Filter) => {
  if (input instanceof HTMLSelectElement) input.value = '';
  else if (input.type === 'checkbox') input.checked = false;
  else for (const other of inputs) if (other instanceof HTMLInputElement && other.name === input.name && !other.value) other.checked = true;
};

const [chipLook, clearLook] = ['#chip-look', '#clear-look'].map((s) => $<HTMLTemplateElement>(s).content.firstElementChild!) as [Element, Element];
function chip(label: string, act: () => void, clear = false) {
  const item = document.createElement('li');
  const button = (clear ? clearLook : chipLook).cloneNode(true) as HTMLButtonElement;
  if (!clear) {
    button.prepend(label);
    button.setAttribute('aria-label', `Turn off: ${label}`);
  }
  button.addEventListener('click', act);
  item.append(button);
  return item;
}

function update() {
  const data = new FormData(form);
  const get = (name: string) => String(data.get(name) ?? '').trim();
  const query = get('q');
  const need = readNeed(query);
  const [category, kind, noCard, commercial] = [get('category'), get('kind'), !!get('nocard') || need.noCard, !!get('commercial') || need.commercial];
  const inCategory = (row: HTMLElement, id: string) => !id || row.dataset.categories!.split(' ').includes(id);
  const fits = (row: HTMLElement, card = noCard) =>
    (!kind || row.dataset.kind === kind) && (!card || row.dataset.card === 'not-required') && (!commercial || !['not-allowed', 'restricted'].includes(row.dataset.commercial!));

  const found = query ? search(entries, query).map((r) => byId.get(r.id)!) : rows;
  const matches = found.filter((row) => fits(row));
  const shown = matches.filter((row) => inCategory(row, category));
  const flat = !!query || !!category;

  rows.forEach((row, i) => { homes[i]!.append(row); row.hidden = !shown.includes(row); });
  if (flat) {
    // A search or one category reads best as a single list, with the offers mainly for that category first.
    const main = (row: HTMLElement) => Number(row.dataset.categories!.split(' ')[0] === category);
    results!.replaceChildren(...(query ? shown : shown.sort((a, b) => main(b) - main(a))));
  }
  results!.hidden = !flat || !shown.length;
  groups!.hidden = flat || !shown.length;
  for (const group of groups!.querySelectorAll<HTMLElement>('.group')) group.hidden = !group.querySelector('.row:not([hidden])');

  // Someone who looks for an offer that ended should learn that it did.
  const wanted = need.own.filter((w) => w.length > 2);
  const ended = [...gone!.querySelectorAll<HTMLElement>('[data-find]')].filter((item) => {
    item.hidden = !!query && !(wanted.length && wanted.every((w) => ` ${item.dataset.find}`.includes(` ${w}`)));
    return !item.hidden;
  });
  gone!.hidden = !ended.length || (!query && (!!category || !shown.length));

  // How many offers each category would show with the other filters as they are.
  for (const input of inputs) if (input.name === 'category') {
    const n = matches.filter((row) => inCategory(row, input.value)).length;
    const label = input.parentElement!;
    label.querySelector('[data-count]')!.textContent = String(n);
    label.toggleAttribute('data-none', !n);
  }

  // With "no card" on, say how many were left out only because the provider does not promise it.
  const unsure = noCard ? found.filter((row) => row.dataset.card !== 'required' && fits(row, false) && inCategory(row, category)).length - shown.length : 0;
  const said = [need.noCard && !get('nocard') ? 'no card needed' : '', need.commercial && !get('commercial') ? 'commercial use not limited' : ''].filter(Boolean);
  const total = document.createElement('strong');
  total.textContent = [offers(shown.length), ...said].join(', ');
  count.replaceChildren(total);
  if (unsure) count.append(` ${unsure} more ${unsure === 1 ? 'matches' : 'match'}, but the provider does not promise that no card is needed.`);

  const on = inputs.filter(isOn);
  chips!.hidden = !on.length;
  chips!.replaceChildren(...on.map((input) => chip(labelOf(input), () => { turnOff(input); change(); words.focus({ preventScroll: true }); })), ...(on.length ? [chip('Clear filters', clearFilters, true)] : []));
  active!.hidden = !on.length;
  active!.textContent = String(on.length);
  active!.setAttribute('aria-label', `${on.length} on`);
  show!.textContent = `Show ${offers(shown.length)}`;

  empty!.hidden = shown.length > 0;
  head!.toggleAttribute('data-empty', !shown.length);
  // Say what stands in the way, and offer the one step that brings results back.
  const without = found.length;
  const names = on.map((input) => `“${labelOf(input)}”`).join(', ');
  const more = !!on.length && without > 0;
  why!.textContent = more ? `${query ? `${offers(without)} ${without === 1 ? 'matches' : 'match'} “${query}”` : `There are ${offers(without)}`}, but none with ${names}.`
    : query ? `Nothing in the list matches “${query}”. Use fewer words, or name the service.` : '';
  keepWords!.hidden = !more;
  keepWords!.textContent = `Turn off filters and show ${offers(without)}`;

  const next = new URLSearchParams([...data].filter(([, v]) => String(v).trim()).map(([k, v]) => [k, String(v).trim()]));
  history.replaceState(null, '', `${location.pathname}${next.size ? `?${next}` : ''}${location.hash}`);
}

/** Updates after an action, and brings the first result back when the reader was further down. */
function change() {
  update();
  if (!sheet.open && list!.getBoundingClientRect().top < 0) list!.scrollIntoView();
}
function clearFilters() {
  inputs.filter(isOn).forEach(turnOff);
  change();
  words.focus({ preventScroll: true });
}

form.addEventListener('input', change);
// The filters sit outside the form, so their events do not reach it.
for (const input of inputs) input.addEventListener('input', change);
form.addEventListener('submit', (e) => { e.preventDefault(); words.blur(); change(); });
form.addEventListener('reset', () => setTimeout(change));
keepWords!.addEventListener('click', clearFilters);
for (const button of document.querySelectorAll<HTMLElement>('[data-try]')) button.addEventListener('click', () => {
  words.value = button.dataset.try!;
  clearFilters();
});

// On a narrow screen the same filters move into a sheet.
const parts = ['terms', 'categories'].map((id) => [$(`#${id}`), $(`#${id}-home`)] as const);
const opener = $('[data-sheet-open]');
opener.addEventListener('click', () => { $('#sheet-body').append(...parts.map(([part]) => part)); sheet.showModal(); });
sheet.addEventListener('close', () => { for (const [part, home] of parts) home.append(part); change(); });
sheet.addEventListener('click', (e) => { if (e.target === sheet || (e.target as Element).closest('[data-sheet-close]')) sheet.close(); });
matchMedia('(min-width: 64rem)').addEventListener('change', (e) => { if (e.matches && sheet.open) sheet.close(); });

document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || sheet.open || (e.target as HTMLElement).matches('input:not([type=radio], [type=checkbox]), textarea, select')) return;
  e.preventDefault();
  words.focus();
  words.select();
});

if (words.value || inputs.some(isOn)) update();
