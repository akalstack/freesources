import { readNeed, search, type Entry } from '../../core/search.ts';

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const form = $<HTMLFormElement>('#filters');
const count = $('#count');
const empty = $('#empty');
const results = $<HTMLOListElement>('#results');
const groups = $('#groups');
const gone = $('#gone');
const entries = JSON.parse($('#index').textContent!) as Entry[];
const rows = [...groups.querySelectorAll<HTMLLIElement>('.row')];
const homes = rows.map((row) => row.parentElement!);
const byId = new Map(rows.map((row) => [row.dataset.id!, row]));

const params = new URLSearchParams(location.search);
for (const [key, value] of params) {
  const field = form.elements.namedItem(key);
  if (field instanceof HTMLInputElement && field.type === 'checkbox') field.checked = value === '1';
  else if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.value = value;
  // An address with an unknown option falls back to "all" instead of an empty select.
  if (field instanceof HTMLSelectElement && field.selectedIndex < 0) field.selectedIndex = 0;
}

function update() {
  const data = new FormData(form);
  const get = (name: string) => String(data.get(name) ?? '').trim();
  const query = get('q');
  const need = readNeed(query);
  const [category, kind, noCard, commercial] = [get('category'), get('kind'), !!get('nocard') || need.noCard, !!get('commercial') || need.commercial];
  const fits = (row: HTMLElement, card = noCard) =>
    (!category || row.dataset.categories!.split(' ').includes(category)) && (!kind || row.dataset.kind === kind) &&
    (!card || row.dataset.card === 'not-required') && (!commercial || !['not-allowed', 'restricted'].includes(row.dataset.commercial!));

  rows.forEach((row, i) => { homes[i]!.append(row); row.hidden = !fits(row); });
  let shown = rows.filter((row) => !row.hidden).length;
  const flat = !!query || !!category;
  if (flat) {
    // A search or one category reads best as a single list.
    const order = query ? search(entries, query).map((r) => byId.get(r.id)!) : [...rows].sort((a, b) => Number(b.dataset.categories!.startsWith(category)) - Number(a.dataset.categories!.startsWith(category)));
    const list = order.filter((row) => !row.hidden);
    results.replaceChildren(...list);
    shown = list.length;
  }
  // With "no card" on, say how many were left out only because the provider does not state it.
  const pool = query ? search(entries, query).map((r) => byId.get(r.id)!) : rows;
  const unsure = noCard ? pool.filter((row) => row.dataset.card !== 'required' && fits(row, false)).length - shown : 0;
  results.hidden = !flat || !shown;
  groups.hidden = flat;
  gone.hidden = flat;
  for (const group of groups.querySelectorAll<HTMLElement>('.group')) group.hidden = !group.querySelector('.row:not([hidden])');
  const said = [need.noCard && !get('nocard') ? 'no card needed' : '', need.commercial && !get('commercial') ? 'commercial use not limited' : ''].filter(Boolean);
  count.textContent = `${shown} ${shown === 1 ? 'offer' : 'offers'}${said.length ? `, ${said.join(', ')}` : ''}${unsure ? `. ${unsure} more ${unsure === 1 ? 'matches' : 'match'}, but the provider does not promise that no card is needed` : ''}`;
  empty.hidden = shown > 0;

  const next = new URLSearchParams([...data].filter(([, v]) => String(v).trim()).map(([k, v]) => [k, String(v).trim()]));
  history.replaceState(null, '', `${location.pathname}${next.size ? `?${next}` : ''}${location.hash}`);
}

form.hidden = false;
form.addEventListener('input', update);
form.addEventListener('submit', (e) => { e.preventDefault(); update(); });
form.addEventListener('reset', () => setTimeout(update));
if (params.size) update();
