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

## Light mode — the pattern

Sunlight ships **two registers**: a dark console (base) and an intentional **light** register
(`html[data-theme="light"]`). Light mode is **not** a dark-mode inversion — it's its own design.
The whole thing lives in the `html[data-theme="light"]` block of `prototype/foundations.css`
(token overrides + shared-component rules). Because pages are token-driven and share
`console.css`/`elite.css`, **that one block applies to every page** — extend it, don't write
per-page light CSS.

Rules (match these for any new light-mode work):

- **Surface ladder — cards float (lighter, not darker):** page/topbar `#FFFDFA` < cards/stage
  `#FFFEFC` < the one focal card `#FFFEFE`. Recessed below: `--c-surface-2 #f7f6f3` (fields) <
  `--c-surface-3 #ebe7df` (tracks). Card stroke `--c-line #ebe8e1` (soft but visible).
- **Controls are outlines, not fills:** chips, search, period button, mast-toggle, KPI icon
  badges, pager buttons → transparent fill + ink stroke `rgba(20,32,27,.22)` (hover `.38`).
- **Selected / primary = dark ink** (`#060a09` buttons & selected pager, `--c-text` dropdown
  selected) — **never gold**.
- **Gold is rationed:** deep gold `--c-accent #a06d12` is the semantic accent; bright `#E6C074`
  is used ONLY on exposure/heat meters and one accent moment per view. All other data marks
  (sparklines, dots, scatter grid/labels) are **ink**.
- **Semantic color reads true:** positive delta = vivid green `#15803d` on a green-tinted pill;
  negative = ember `#b0413a`. Text is ink at three levels (`#14201b` / `.70` / `.52`).
- **Dark islands:** only the rail always stays dark (re-declares the dark palette). Focal
  content cards are **light** — `.op-hero` (Opportunities) and `.explainer` (Research) were
  converted; only dossier's `.thesis` remains dark for now. The topbar is **light** too.
- **Quiet interaction:** hover wash `--c-hover rgba(20,32,27,.045)` (rows + dropdown items match);
  gentle scrollbar `--c-scroll-thumb .18 → --c-scroll-hover .30`; ink `::selection`.
- **Baked SVG:** ivory (`#ece4d6`, `rgba(236,228,214,…)`) or dark (`#18221d`) `fill`/`stroke`
  attributes need explicit `html[data-theme="light"]` overrides (CSS beats inline attrs).

Always verify a light-mode change in the browser at `data-theme="light"` before committing.

## Responsive

Two breakpoints, layered:
- **Tablet `≤1180px`** (per-page CSS): multi-column page grids collapse toward one
  column; KPI/stat strips drop to 2-col; sticky asides become static.
- **Mobile `≤640px`** (shared block in `prototype/console.css`): single column
  throughout, 16px gutters, slimmer rail (54px), lean topbar (search shrinks to one
  line, ticker hidden), `.con-head` wraps, hero headings trimmed.

Rules for new work:
- Wide things that can't stack (the hot-board `.hb-matrix`, data tables via
  `.tbl-wrap`) carry `overflow-x:auto` at **all** widths — they scroll when narrower
  than their content and stay inert on desktop. Wrap any new wide `<table>` in
  `<div class="tbl-wrap">`.
- A `1fr` grid track grows to its content's min-width; use `minmax(0,1fr)` when a
  stacked column must shrink below its content (and add `min-width:0` on flex/grid
  children that hold long text).
- Inline fixed widths (e.g. the discover floatcard's `width:312px`) need
  `!important` overrides in the mobile block — see `.uni-row`.
- Verify with the preview at **390 / 820 / 1440** and confirm
  `document.documentElement.scrollWidth === clientWidth` (no horizontal overflow).

## Build rules

- Consume tokens via the `--c-*` / `--s-*` / `--node-*` variables (defined once in `prototype/console.css :root`,
  documented in `agent/tokens.json`). No hardcoded hex — except SVG `fill`/`stroke` (CSS vars can't reach them).
- Reuse cataloged components (rail, KPI card, universe scatter, floatcard, side-index, hot-board matrix,
  tag-s chips, buttons) over new patterns.
- After a change, serve the prototype and verify in the browser.

## What this is NOT

The reusable, client-agnostic toolkit is **ADS-core** (separate). This repo is the **Sunlight product
layer** — only push genuinely reusable patterns back up to ADS-core.
