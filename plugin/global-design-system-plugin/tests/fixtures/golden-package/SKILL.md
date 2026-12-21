---
name: golden-ui-design-system
description: "Design system exported from the Figma file \"Golden UI\". Use when building UI that must follow these tokens, components and rules."
---
# Golden UI — agent entrypoint

Use the exported design system as the source of truth. Read its readiness report before relying on any design value.

## Read order

1. `AGENTS.md` — execution rules
2. `agent/context.json` — compact catalog and preflight readiness
3. `ai-control.md` — current creativity policy
4. `design.md` — rules and overview
5. `tokens.css` — canonical values
6. `components/index.json` — detailed component graph when needed
7. `reference/index.json` — detailed reference evidence when needed

## Authority

- Values come from `tokens.css` only: colors, spacing, radius, borders, shadows, typography.
- Components come from the exported family and variant catalog; reuse the exact HTML and shared styles when present.
- `reference/` pages are evidence of composition, not a source of values.
- If a value or component is missing, report its identity and follow the current creativity policy; never silently hard-code a replacement.

## Contextual retrieval

Use the compact `agent/context.json` catalog first. Start in `reference/index.json` for detailed evidence; filter `entries` by page, frame name, viewport, component/family ID, variant properties, token variable or pattern ID. Do not open every reference. Open only relevant HTML files. Preserve the observed shell and layout and follow resolved links. Links marked `unresolved-in-package` are missing evidence. If a detailed index is available, inspect only matching records and their exceptions.

## Implementation checklist

1. For a new page, start from the nearest existing screen. For an edit, keep the current shell and change only the requested region. For a fidelity repair, compare the rendered screen at the reference width before changing styles.
2. Map each region (navigation, header, cards, controls, tables) to its reference file, family ID, variant ID and token names. Reuse the application component when its identity matches. Never add markers to an imitation.
3. Load tokens.css before components.css. Check the active theme, text classes and actual font availability. Preserve RTL and isolate mixed-direction identifiers. Do not copy preview body margins or backgrounds.
4. Inspect the first mismatching computed style. Trace its selector and CSS variable to the exported source. Remove overrides, local palettes and fallback literals. Report missing bindings with the affected region and ID.

## Rules

- Use `var(--name)` and the `.text-*` classes; never literals.
- Keep exported component structure and class names. Retain family and variant identity with component markers.
- Do not edit `tokens.css`, `components.css` or `manifest.json` by hand.
- Follow the creativity policy when available. If absent, report the missing policy and avoid unapproved deviations.

## Task guides

- `guides/component-reuse.md`: reuse existing components and variants.
- `guides/visual-fidelity.md`: preserve visual identity and review the render.
- `guides/page-generation.md`: compose features and document evidence.

## Verification

Before implementation, check package readiness. Before delivery, follow `AGENTS.md` and run `node scripts/verify.mjs ui <ui-dir> --package <package-dir> --strict` when available. The verifier is available from the development package when accessible. Static checks do not prove visual similarity; report missing evidence, deviations, rendered review and actual verification results.

## Inventory

| Item | Count |
|---|---|
| Tokens | 4 |
| Components | 1 |
| Component HTML | 1 |
| Icons | 0 |
| Reference pages | 2 |
| Observed patterns | 1 |
| Text styles | 1 |

## Components

- Button (component-set, 1 variant(s))

## References

- Home → `reference/Home.html`
- Settings → `reference/Settings.html`
