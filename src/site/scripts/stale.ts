import { PROJECT } from '../../core/config.ts';
import { ageInDays, isStale } from '../../core/stale.ts';

// Pages are static, so the age is worked out again when someone opens them.
for (const el of document.querySelectorAll<HTMLElement>('[data-stale]')) {
  const checked = el.dataset.stale!;
  el.hidden = !isStale(checked, PROJECT.staleAfterDays);
  const age = el.querySelector('[data-age]');
  if (age) age.textContent = String(ageInDays(checked));
}
