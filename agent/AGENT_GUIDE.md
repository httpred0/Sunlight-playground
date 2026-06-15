# Sunlight ADS — agent guide

Query this design system before building Sunlight UI. Don't invent tokens or restyle from scratch.

## Tools (via the `sunlight-ads` MCP server)

| Tool | Use |
|---|---|
| `list_components` | See every product component (id, name, role, pages). |
| `get_component {id}` | Full anatomy / variants / states / interactions / tokens for one component. |
| `get_tokens {group?}` | All tokens, or one group (`fonts`, `brandPrimitives`, `consoleTier`, `status`, `viz`, `radius`, `spacing`, `motion`, `elevation`). |
| `get_brand` | Palette, type, CTA labels, avoid-patterns. |
| `search {query}` | Keyword search across components + tokens. |

## Decision logic

1. **New screen?** Reuse existing components (`list_components`) before creating anything. The rail, masthead, KPI card, universe scatter, floatcard, side-index, hot-board matrix, tag-s chips, and buttons cover most needs.
2. **Color/spacing/type?** Pull from `get_tokens`. Never hardcode hex — the only sanctioned literals are SVG `fill`/`stroke` (CSS vars can't reach SVG presentation attributes).
3. **Numbers / money / ranges** → always `--font-family-monospace` (Geist Mono), tabular.
4. **One accent rule** → gold (`--c-accent` / `#e6c074`) only for exposure/heat and the single primary action per view.
5. **One elevated surface** per view (the floatcard pattern); everything else flat with hairline dividers.

## Build rules

- Fonts: Geist (UI) · Sora (display/editorial accents) · Geist Mono (data). **No serif.**
- Surfaces from `consoleTier` tokens; dividers `--c-line` / `--c-line-2`; cards `--r-card` (12px), inner panels 8px, chips/buttons pill.
- Avoid: bright startup colors, AI-glow gradients, excessive borders, rounded-everything.

## Verify

Serve the prototype (`npm run serve` → http://localhost:4300) and confirm: gold stays the only accent, mono numerals, fonts loaded, one elevated surface, hairlines over boxes.
