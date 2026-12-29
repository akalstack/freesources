# Data

One file per offer in `data/offers/<id>.json`. The schema is `src/core/schema.ts`, and `npm run validate` checks every file.

| Field | Meaning |
| --- | --- |
| `kind` | `always-free`, `trial-credit`, `included-with-plan`, or `program` for students, open source and startups |
| `expires` | How long a credit or trial lasts |
| `notice` | Something that changes soon, such as a shutdown |
| `limits` | See below |
| `card`, `phone` | `not-required`, `required`, `sometimes` or `unknown` |
| `commercialUse` | `allowed`, `not-allowed`, `restricted` or `unknown` |
| `trainsOnData` | `yes`, `no`, `opt-out`, `varies` or `unknown` |
| `atLimit` | `stops`, `throttles`, `bills`, `depends` or `unknown` |
| `caveats` | Things people miss. One with a number needs a source |
| `agent` | Environment variables, docs and a short example |
| `sources` | Official pages. Everything above points to one of these by its key |
| `checkedAt` | The day a person or a full check confirmed every statement |

`unknown` means we found no official answer. It is not a yes or a no.

## A limit

```json
{
  "metric": "Requests",
  "applies": "openai/gpt-oss-120b",
  "scope": "organization",
  "amount": 100,
  "unit": "requests",
  "period": "day",
  "source": "limits",
  "quote": "openai/gpt-oss-120b 10 100 8K 200K"
}
```

- `amount` is a number or `"unlimited"`.
- `period` is a length of time, `once` for a one-time grant, or `total` for a standing cap such as storage.
- `scope` is who shares the limit, and `resets` is when it starts again.
- `quote` is the exact text on the source page. The checker looks for it, ignoring case, spacing and Markdown marks. If a value does not say what it belongs to, join it to its heading with ` … `, such as `Active CPU … 4 CPU-hrs`. The parts must stand close together on the page.

A limit without a public number looks like this:

```json
{
  "metric": "Requests per minute",
  "unpublished": true,
  "seeUrl": "https://aistudio.google.com/rate-limit",
  "source": "limits",
  "quote": "..."
}
```

## Offers that ended

`data/gone.json` lists offers that other lists still show, with the page that says they ended and what to use instead.

## Age

An offer is stale when `checkedAt` is more than `staleAfterDays` days ago (`freesources.config.json`). The website and the agent tools work this out when they are read, so an old copy still warns.
