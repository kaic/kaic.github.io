# Design system: Modernidade com Memória

Vendored copy of the personal design system (v1.0 candidate, November 2026).

- `css/mm.tokens.css`: primitives, semantic tokens and registers. Generated; do not edit by hand. It is the only file allowed to contain hex values (`npm run check:hex`).
- `css/mm.components.css`: component library. Every value references a token.

This site uses the **archive** register (`data-register="archive"` on `<html>`) and switches theme through `data-theme="light|dark"` on `<html>`.
Fonts are loaded with `next/font` (see `src/theme/fonts.ts`) instead of the Google Fonts import shipped with the original `mm.css`.
