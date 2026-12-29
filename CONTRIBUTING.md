# Contributing

The limits are the point of this project. A missing number is fine. A wrong one is not.

## Report a wrong limit

Open an issue with the offer, the new limit and a link to the official page.

## Add or fix an offer

Each offer is one file in `data/offers/`. Copy a similar one. [docs/data.md](docs/data.md) explains the fields.

1. Open the provider's own page today. Do not use a blog, a list or your memory.
2. Copy the words that state the limit into `quote`, exactly. Pick words that include the number.
3. Set `checkedAt` to today.
4. Run `npm run limits -- <id>`. It must find every quote.
5. Run `npm run check` and commit the changed files in `dist` and `skills` too.

Rules:

- If the provider gives no number, use `"unpublished": true`. Do not estimate.
- If you find no official answer about a card, commercial use or training, use `"value": "unknown"`.
- Check whether the limit is per project, per account or per model, and for free or paid use.
- Keep free-forever and trial credit apart. They are different kinds.
- When a free offer ends, delete its file and add it to `data/gone.json`.

We do not list ways around a limit, shared keys, repeated trials or several accounts.

## When a check fails

The `Limits` workflow runs each week and lists problems in one issue.

- **Changed or gone**: read the page. Update the limit and the quote, or only the quote if the wording moved.
- **Did not open**: try the page yourself. If it blocks scripts, set `manual` on that source with the reason.
- **Stale**: nobody confirmed the offer in time. After reading the pages, run `npm run limits -- <id> --confirm`. It sets today's date only if every quote is still there. It never changes a limit.
