# Sunlight ADS

The **Sunlight Agentic Design System** — a self-contained, local design system for the Sunlight
intelligence product, modelled on the ADS-core pattern. It holds the tokens, the component
catalog, the brand rules, an MCP server that makes all of it queryable, and the live token-driven
prototype that proves it.

```
sunlight-ads/
├── .mcp.json              # registers the MCP server with Claude Code
├── CLAUDE.md              # brand non-negotiables + how to build Sunlight UI
├── agent/
│   ├── tokens.json        # the token spec (source of truth)
│   ├── components.json    # the 20 bespoke product components (anatomy, variants, states, tokens, pages)
│   ├── AGENT_GUIDE.md     # tool list + decision logic
│   └── mcp-server.cjs     # zero-dependency stdio MCP server (5 query tools)
├── brand/
│   └── client-theme.json  # palette / type / shape / CTA labels / avoid-patterns
├── explorer/index.html    # the showroom — data-driven from agent/*.json (sidebar · preview · spec / token swatches)
├── tokens/css/            # the token CSS the prototype consumes (core, typography, themes/, component-tokens, index)
├── prototype/             # the live reference UI — 2 token-driven pages (discover, login) + assets (Geist / Sora / Geist Mono)
└── scripts/serve.cjs      # static server
```

## Run

```bash
npm run serve     # static server -> http://localhost:4300
                  #   /explorer/            the design-system showroom (nav · live previews · specs · tokens)
                  #   /prototype/discover.html   the live reference product UI
npm run mcp       # MCP server (stdio) — usually launched by Claude Code via .mcp.json
```

The **explorer** mirrors ADS-core's showroom: a grouped sidebar (Foundations · Tokens · Components),
token pages with live swatch/scale grids, and per-component a live preview (the real prototype page in
an iframe) beside its spec (anatomy, variants, states, interactions, tokens). It reads `agent/tokens.json`
+ `agent/components.json`, so it stays in sync with the source of truth.

The MCP server needs **no install** (pure Node, stdio JSON-RPC). After Claude Code loads `.mcp.json`,
the `sunlight-ads` tools (`list_components`, `get_component`, `get_tokens`, `get_brand`, `search`)
become available.

## Type system

**Geist** (UI/structure) · **Sora** (editorial/display accents) · **Geist Mono** (data/numerals). No serif.

## Relationship to ADS-core

ADS-core is the generic, client-agnostic toolkit. **This repo is the Sunlight product layer** that
lives locally with the product: Sunlight-specific tokens + the bespoke components we built on top of
the ADS language. Only genuinely reusable patterns should ever flow back up into ADS-core.

## Status

Tokens reconciled to one source of truth · literals promoted · 20 components cataloged · MCP server
queryable · **explorer/showroom built**. This is now at parity with the ADS-core pattern. Next
candidates: isolated component specimens in the explorer (vs. full-page iframes), and pushing any
genuinely reusable patterns back up into ADS-core.
