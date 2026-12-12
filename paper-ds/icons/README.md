# Lucide icons for Paper DS

`components.json` sets `iconLibrary: "lucide"`. Specimens must use the same glyphs as `lucide-react` imports in `packages/ui`.

## Files

- `lucide-used.json` — SVG markup for every icon referenced by UI components
- `*.svg` — black 24px exports for reference
- `paper-nodes.json` — Paper page **Icons** artboard + per-icon cell/glyph node ids

## Usage in Paper

Prefer cloning the glyph frame from the Icons page via `<x-paper-clone node-id="…" />`, or paste the `svg16` / `svg24` string from `lucide-used.json` with `stroke` set to a theme token (`var(--color-foreground)` / `var(--color-dark-foreground)` / `var(--color-muted-foreground)`).

Do not invent alternate icon shapes.
