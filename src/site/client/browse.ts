import { readNeed, search, type Entry } from '../../core/search.ts';

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const form = $<HTMLFormElement>('#filters');
const words = form.elements.namedItem('q') as HTMLInputElement;
const [count, chips, empty, results, groups, gone, list, panel, active, show, keepWords] = ['#count', '#chips', '#empty', '#results', '#groups', '#gone', '#list', '#panel', '#active', '#show', '#keep-words'].map((s) => $(s)) as [HTMLElement, ...HTMLElement[]] & HTMLElement[];
const sheet = $<HTMLDialogElement>('#sheet');
const entries = JSON.parse($('#index').textContent!) as Entry[];
const rows = [...groups!.querySelectorAll<HTMLLIElement>('.row')];
const homes = rows.map((row) => row.parentElement!);
const byId = new Map(rows.map((row) => [row.dataset.id!, row]));
const inputs = [...panel!.querySelectorAll<HTMLInputElement>('input')];
const labelOf = (input: HTMLInputElement) => input.nextElementSibling!.textContent!;
const offers = (n: number) => `${n} ${n === 1 ? 'offer' : 'offers'}`;

// An address with an unknown option falls back to the first one, "all".
for (const [key, value] of new URLSearchParams(location.search)) {
  if (key === 'q') words.value = value;
  else for (const input of inputs) if (input.name === key && input.value === value) input.checked = true;
}

const turnOff = (input: HTMLInputElement) => {
  if (input.type === 'checkbox') input.checked = false;
  else inputs.find((other) => other.name === input.name && !other.value)!.checked = true;
};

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
    label.querySelector('small')!.textContent = String(n);
    label.classList.toggle('none', !n);
  }

  // With "no card" on, say how many were left out only because the provider does not promise it.
  const unsure = noCard ? found.filter((row) => row.dataset.card !== 'required' && fits(row, false) && inCategory(row, category)).length - shown.length : 0;
  const said = [need.noCard && !get('nocard') ? 'no card needed' : '', need.commercial && !get('commercial') ? 'commercial use not limited' : ''].filter(Boolean);
  const total = document.createElement('strong');
  total.textContent = [offers(shown.length), ...said].join(', ');
  count.replaceChildren(total);
  if (unsure) count.append(` ${unsure} more ${unsure === 1 ? 'matches' : 'match'}, but the provider does not promise that no card is needed.`);

  const on = inputs.filter((input) => input.checked && input.value);
  chips!.hidden = !on.length;
  chips!.replaceChildren(...on.map((input) => {
    const [item, button] = [document.createElement('li'), document.createElement('button')];
    button.type = 'button';
    button.textContent = labelOf(input);
    button.setAttribute('aria-label', `Turn off: ${labelOf(input)}`);
    button.addEventListener('click', () => { turnOff(input); change(); words.focus({ preventScroll: true }); });
    item.append(button);
    return item;
  }));
  if (on.length) {
    const [item, clear] = [document.createElement('li'), document.createElement('button')];
    clear.type = 'button';
    clear.className = 'plain';
    clear.textContent = 'Clear filters';
    clear.addEventListener('click', clearFilters);
    item.append(clear);
    chips!.append(item);
  }
  active!.hidden = !on.length;
  active!.textContent = String(on.length);
  active!.setAttribute('aria-label', `${on.length} on`);
  show!.textContent = `Show ${offers(shown.length)}`;
  empty!.hidden = shown.length > 0;
  keepWords!.hidden = !query || !on.length;
  keepWords!.textContent = `Search all offers for “${query}”`;

  const next = new URLSearchParams([...data].filter(([, v]) => String(v).trim()).map(([k, v]) => [k, String(v).trim()]));
  history.replaceState(null, '', `${location.pathname}${next.size ? `?${next}` : ''}${location.hash}`);
}

/** Updates after an action, and brings the first result back when the reader was further down. */
function change() {
  update();
  if (!sheet.open && list!.getBoundingClientRect().top < 0) list!.scrollIntoView();
}
function clearFilters() {
  inputs.forEach((input) => input.checked && input.value && turnOff(input));
  change();
  words.focus({ preventScroll: true });
}

form.addEventListener('input', change);
// The panel sits outside the form, so its events do not reach it.
panel!.addEventListener('input', change);
form.addEventListener('submit', (e) => { e.preventDefault(); words.blur(); change(); });
form.addEventListener('reset', () => setTimeout(change));
keepWords!.addEventListener('click', clearFilters);

// On a narrow screen the same panel moves into a sheet.
const wide = matchMedia('(min-width: 64rem)');
$('#open-sheet').addEventListener('click', () => { $('#sheet-body').append(panel!); sheet.showModal(); });
sheet.addEventListener('close', () => { $('#side').append(panel!); change(); });
sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
$('#close-sheet').addEventListener('click', () => sheet.close());
show!.addEventListener('click', () => sheet.close());
wide.addEventListener('change', () => { if (wide.matches && sheet.open) sheet.close(); });

document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || sheet.open || (e.target as HTMLElement).matches('input:not([type=radio], [type=checkbox]), textarea, select')) return;
  e.preventDefault();
  words.focus();
  words.select();
});

if (words.value || inputs.some((input) => input.checked && input.value)) update();
