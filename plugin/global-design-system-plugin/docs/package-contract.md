# Generated package contract

This document is the human-readable contract for the ZIP produced by the plugin. The machine-readable contracts are the
JSON Schemas in [`../schemas/`](../schemas/) and the verifier in [`../scripts/verify.mjs`](../scripts/verify.mjs).

The package is a one-way export (decision D1). Nothing in it is imported back into Figma, and no file is written to the
Figma document by the export path.

## Modes and file counts

`gen(model, mode)` filters files by a numeric tier (`tier <= { minimal: 0, standard: 1, full: 2, agent: 3 }[mode]`).
Counts below are produced by `tests/docs-consistency.test.js` from the synthetic golden fixture, so they include one
component and two reference frames. A real file with more components or frames produces more files in the same tiers.

<!-- FILE-COUNTS:START -->
| Mode | Files | What it adds |
|---|---|---|
| `minimal` | 8 | `AGENTS.md`, `agent/context.json`, `design.md`, `tokens.css`, `SKILL.md`, `ai-control.md` and one HTML per reference frame |
| `standard` | 19 | adds `assets/index.json` when fonts or binaries exist, `tokens.md`, `components.md`, `components.css`, component HTML, `components/index.json`, `reference/index.json`, `validation.md` and three task guides |
| `full` | 28 | adds `rules/index.json`, `rules/design-rules.json`, `metadata/decisions.json`, `metadata/token-map.json`, `metadata.json`, `manifest.json`, `validation-report.json`, `preview.html` for screens and variants, standalone `scripts/verify.mjs` |
| `agent` | 29 | adds `rules/validation-rules.json` |
<!-- FILE-COUNTS:END -->

The UI always requests `full` (`ui.html` sends `mode: 'full'`), so a downloaded package is the 28-file shape above,
plus one HTML file per component variant and per reference frame.

## Files

### Tier 0 — always present

| Path | Role |
|---|---|
| `design.md` | Human and agent overview: rules, read order, typography, themes, project context. |
| `AGENTS.md` | Project instructions, preflight, reuse rules and required delivery evidence. |
| `agent/context.json` | Compact package-mode-aware readiness, unavailable token and dependency evidence, component/variant catalog and reference catalog. |
| `SKILL.md` | Agent entrypoint: read order, authority order, contextual-retrieval protocol, verification commands. |
| `tokens.css` | Single source of truth for every value: CSS variables, `.text-*` classes, paints, shadows, `[data-theme]` selectors. |
| `ai-control.md` | `adherence_level` front matter, per-level behaviour, always-rules. Read before every task. |
| `content.md` | Product context pack. **Not** part of the default package (decision D6); produced only when the content pack is explicitly requested. |
| `components.css` | Rules for the exported component HTML, once per component. |
| `reference/<frame>.html` | One standalone HTML document per selected reference frame, named after the frame. |
| `reference/assets/<file>` | Binary assets used by a reference frame, externalized instead of inlined. |

### Tier 1 — `standard` and above

| Path | Role |
|---|---|
| `tokens.md` | Explains tokens: accounting, per-category tables, aliases, modes, gaps. |
| `components.md` | Component list with exact sizes, variants, Spec CSS built only from tokens. |
| `components/<component>.html` | One HTML document per main component and per component-set variant. |
| `components/index.json` | Schema `1.1.0`. Coverage, variant rows, component graph, observed patterns, and a **pointer** to `reference/index.json`. |
| `reference/index.json` | Canonical source-evidence index: page, file, viewport, pattern, component, variant, instance, token and link evidence, plus `cssMode`. |
| `validation.md` | Design-system health, grouped findings, package self-check score. |
| `guides/component-reuse.md` | How to select and reuse an exported variant with identity markers. |
| `guides/visual-fidelity.md` | How to preserve and compare the selected reference's layout and visual system. |
| `guides/page-generation.md` | Feature composition and delivery evidence workflow. |

### Tier 2 — `full` and above

| Path | Role |
|---|---|
| `metadata/token-map.json` | Canonical token data: stable IDs, alias chains, roles, per-mode status, CSS emission state. |
| `manifest.json` | Inventory: generator, source, scope, capabilities, dependencies, limitations, validation status, output fingerprints. |
| `metadata.json` | Generator version, timestamp and mode. Excluded from fingerprints because it changes every run. |
| `validation-report.json` | Complete findings array plus package findings and counts. |
| `icons.json` | Detected icons with confidence and evidence, when any icon was detected. |
| `scripts/verify.mjs` | Portable Node.js package and UI verifier with embedded schemas; `--strict` checks token provenance and component markers. |

### Tier 3 — `agent` only

| Path | Role |
|---|---|
| `rules/validation-rules.json` | The rule IDs that fired for this file, so an agent can react without parsing prose. |

## Deliberately not shipped

| Not shipped | Why |
|---|---|
| `schemas/` | Decision D5. Standalone schema files remain in development; the portable verifier embeds them internally. |
| `tests/`, build scripts, `engines/` | Development-only. The full package includes only the portable verification script. |
| Font files | Decision D7 is unresolved. The Figma Plugin API does not hand out font files, and bundling a font without a licence is a legal risk. Custom fonts are declared, then referenced by `@font-face` with a `fonts/` folder the user must supply. |
| Figma layer images or screenshots | Reference output is HTML only; previews stay inside the plugin. |
| `content.md` by default | Decision D6. Product context stays in `design.md` → Project Context. |

## Migration notes

| Change | Consumers must |
|---|---|
| `components/index.json` `1.0.0` → `1.1.0` | Stop reading `references.entries`; follow `references.index` to `reference/index.json`. This is an intentional breaking change; the duplicate list is not retained. |
| Reference CSS gained an explicit mode | Read `reference/index.json.cssMode`; new UI selections use Shared and preserve saved preferences. |
| `content.md` left the default package | Read Project Context from `design.md` instead. |
| Fingerprints were added to `manifest.outputs` | Treat `manifest.json` and `metadata.json` as unhashed by design; both exclusions are declared in the manifest. |

## Verifying a package

```bash
node scripts/verify.mjs package <package-dir>
node scripts/verify.mjs ui <ui-dir> --package <package-dir> --strict
```

Rules, severities and fixes are catalogued in [`verify-rules.md`](verify-rules.md). A package that passes `verify` still
cannot be claimed as visually correct: the verifier checks internal consistency, never design quality.
