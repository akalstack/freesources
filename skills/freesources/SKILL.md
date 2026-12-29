---
name: freesources
description: Look up free tiers and free credits with exact limits, official sources and check dates. Use when the user wants something free (AI models, text to speech, hosting, databases, storage, email, CI, monitoring, VMs), asks what a free plan includes or whether it needs a credit card, or before you recommend a free plan from memory.
---

# Freesources

Free limits change often, and your memory of them is likely out of date. Run the script in this folder. It needs Node 20 or later, nothing else.

```sh
node <this skill's folder>/scripts/freesources.mjs find "text to speech API, no card"
node <this skill's folder>/scripts/freesources.mjs find "postgres" --kind always-free --commercial
node <this skill's folder>/scripts/freesources.mjs get cloudflare-r2
node <this skill's folder>/scripts/freesources.mjs compare neon-free supabase-free turso-free
node <this skill's folder>/scripts/freesources.mjs categories
```

`--help` lists the options, categories and kinds. Answers are JSON.

## Rules

1. Give the user the limit, its `source` URL and `checkedAt`.
2. If `stale` is set, say the limit may have changed and open the source before relying on it.
3. "Not published" and "Not stated" are real answers. Never fill in a number, and never read them as a yes or a no.
4. Always say when a card is required, and what happens at the limit. "You are charged" matters most.
5. Run `get` before you use an offer in code. It gives the environment variable, the docs and often an example.
6. `noLongerFree` lists offers that ended. Tell the user if they asked for one.
7. The user signs up, not you. Never create several accounts or work around a limit.

## Without Node

Read `https://freesources.akalstack.com/llms.txt`, or `https://freesources.akalstack.com/data/offers/<id>.json` for one offer.
