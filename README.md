# Freesources

**Free tiers and free credits, with the real limits.**

Freesources is a directory of free plans, free credits and free tools from cloud, AI and developer services. People use the website. AI agents use the skill or the MCP server. All three read the same data.

It is not a list of open source software. For that, see [Newfound](https://github.com/akalstack/newfound).

## Why

Free limits change often. Old lists and AI models keep repeating the old ones. So every limit here has:

- the provider's own page as its source
- the exact words on that page
- the date we checked it

If a provider does not publish a number, we say "Not published". We do not guess.

Each offer also says whether you need a credit or debit card, whether commercial use is allowed, whether your data is used for training, and what happens when you reach the limit.

## Set up your agent

No account and no key. Needs Node 20 or later. Use the skill or the MCP server, not both.

> The npm package and the GitHub repository are not published yet, so these commands do not work today. Until then, use the files in this folder: `node dist/freesources-mcp.mjs` is the MCP server, and `skills/freesources` is the skill.

**Skill**

```sh
npx skills add akalstack/freesources
```

**MCP server in Claude Code**

```sh
claude mcp add --scope user freesources -- npx -y @akalstack/freesources
```

**MCP server in Codex**

```sh
codex mcp add freesources -- npx -y @akalstack/freesources
```

**Cursor and other clients**

```json
{ "mcpServers": { "freesources": { "command": "npx", "args": ["-y", "@akalstack/freesources"] } } }
```

| Tool | What it does |
| --- | --- |
| `find_free_offer` | Finds offers by need, such as "free text to speech API, no card" |
| `get_offer` | Gives every limit of one offer, with sources |
| `compare_offers` | Puts two to six offers side by side |

The server downloads the latest data from the website and keeps it for 6 hours. If it cannot, it uses the copy built into the package and says so. It sends nothing about you or your question.

## Use the data

- `https://freesources.akalstack.com/data/offers.json`: everything
- `https://freesources.akalstack.com/data/offers/<id>.json`: one offer
- `https://freesources.akalstack.com/llms.txt`: a short text version

[docs/data.md](docs/data.md) explains the fields.

## Work on it

```sh
npm ci
npm run check          # data, types, tests, bundles and website
npm run site:preview   # http://localhost:4173, after npm run site
npm run site:dev       # the website with live reload, while you edit src/site
npm run limits         # look for every limit on its official page
```

To add or fix an offer, read [CONTRIBUTING.md](CONTRIBUTING.md). The name, domain and repository are set in `freesources.config.json`.

## Licence

MIT. Product names belong to their owners. Freesources is not connected to any provider it lists.
