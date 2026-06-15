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
├── tokens/css/            # the token CSS the prototype consumes (core, typography, themes/, component-tokens, index)
├── prototype/             # the live reference UI — 9 token-driven pages + assets (Geist / Sora / Geist Mono)
└── scripts/serve.cjs      # static server
```

## Run

```bash
npm run serve     # prototype  -> http://localhost:4300  (redirects to /prototype/discover.html)
npm run mcp       # MCP server (stdio) — usually launched by Claude Code via .mcp.json
```

The MCP server needs **no install** (pure Node, stdio JSON-RPC). After Claude Code loads `.mcp.json`,
the `sunlight-ads` tools (`list_components`, `get_component`, `get_tokens`, `get_brand`, `search`)
become available.

## Type system

**Geist** (UI/structure) · **Sora** (editorial/display accents) · **Geist Mono** (data/numerals). No serif.

## Relationship to ADS-core

ADS-core is the generic, client-agnostic toolkit. **This repo is the Sunlight product layer** that
lives locally with the product: Sunlight-specific tokens + the bespoke components we built on top of
the ADS language. Only genuinely reusable patterns should ever flow back up into ADS-core.

## Status / next

Foundation is in place (tokens reconciled to one source of truth, literals promoted, components
cataloged, MCP queryable). Next: a **component explorer** that renders catalog entries for visual
verification (the one ADS-core piece not yet ported here).
