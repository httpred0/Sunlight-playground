# Sunlight ADS — agent instructions

This is the **Sunlight Agentic Design System**: the source of truth for building Sunlight
intelligence-product UI. When asked to build or change Sunlight screens, work from this system —
query it (MCP tools below), reuse its components, consume its tokens. Do not invent new tokens or
restyle from scratch.

## Query it first

The `sunlight-ads` MCP server exposes: `list_components`, `get_component {id}`, `get_tokens {group?}`,
`get_brand`, `search {query}`. See `agent/AGENT_GUIDE.md`. Specs live in `agent/tokens.json` and
`agent/components.json`; the prototype is in `prototype/` (run `npm run serve`).

## Brand non-negotiables

- **Type**: Geist (UI), Sora (display/editorial accents), Geist Mono (all numbers, tabular). **No serif.**
- **One accent**: gold (`--c-accent` `#e6c074`) — only for exposure/heat and the single primary action per view.
- **Hairlines, not boxes** (`--c-line` ink-on-dark 8–12%). Soft 12px cards, 8px inner panels, pill chips/buttons.
- **Exactly one elevated surface** per view (the floatcard), lifted by a gold-tinted glow shadow — no hard border.
- **Avoid**: bright startup colors, AI-glow gradients, excessive borders.

## Build rules

- Consume tokens via the `--c-*` / `--s-*` / `--node-*` variables (defined once in `prototype/console.css :root`,
  documented in `agent/tokens.json`). No hardcoded hex — except SVG `fill`/`stroke` (CSS vars can't reach them).
- Reuse cataloged components (rail, KPI card, universe scatter, floatcard, side-index, hot-board matrix,
  tag-s chips, buttons) over new patterns.
- After a change, serve the prototype and verify in the browser.

## What this is NOT

The reusable, client-agnostic toolkit is **ADS-core** (separate). This repo is the **Sunlight product
layer** — only push genuinely reusable patterns back up to ADS-core.
