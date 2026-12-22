# Documentation index

[2.3 RC2 release candidate, visual review and viewport comparisons](v2.3-validation.md)

[2.2 release candidate and validation results](v2.2-validation.md)

[Version 2.1 design evidence and rule provenance](v2.1-design-evidence.md)

Read in this order when you need to understand, verify or change the product contract.

## Full project context

| # | Document | Audience | What it answers |
|---|---|---|---|
| 1 | [`project-context.md`](project-context.md) | everyone, including a new AI agent | the complete product context: purpose, architecture, data flow, capabilities, engines, package, decisions, limits and safe-change guide |
| 2 | [`logic-reference.md`](logic-reference.md) | maintainer, agent | the internal logic: state objects, message protocol, resolver, graph, patterns, validation, generator and invariants |
| 3 | [`engine-pipeline.md`](engine-pipeline.md) | maintainer, agent | the Pixel-Perfect HTML engine: source, contract, vendor closure, sync, build, timeout, fallback and troubleshooting |
| 4 | [`ui-ux.md`](ui-ux.md) | designer, frontend maintainer, agent | every screen, interaction, visual state, preview, progress, ZIP and accessibility rule |
| 5 | [`operations-testing.md`](operations-testing.md) | maintainer, agent | exact commands for build, sync, test, verify, Golden, ZIP, benchmark, release and failure recovery |

## Contract and status

| # | Document | Audience | What it answers |
|---|---|---|---|
| 6 | [`README.md`](../README.md) | anyone installing the plugin | install, build, test and the output package at a glance |
| 7 | [`package-contract.md`](package-contract.md) | consumer of a generated package | which files exist in each mode, which are mandatory, what is deliberately not shipped |
| 8 | [`verify-rules.md`](verify-rules.md) | whoever validates a package or generated UI | every rule ID, its severity, meaning and fix |
| 9 | [`glossary.md`](glossary.md) | everyone | the exact meaning of the domain terms used across the docs |
| 10 | [`v2.0-acceptance-checklist.md`](v2.0-acceptance-checklist.md) | maintainer | what currently passes, what is blocked and why |
| 11 | [`v2-architecture-decisions.md`](v2-architecture-decisions.md) | maintainer | the seven decisions D1–D7, their status and their migration impact |
| 12 | [`d7-font-asset-contract-proposal.md`](d7-font-asset-contract-proposal.md) | maintainer, legal/privacy | the proposed font and asset licence contract (D7), still proposed |
| 13 | [`traceability-matrix.md`](traceability-matrix.md) | maintainer, reviewer | the current v2.0 requirement → implementation → test mapping |
| 14 | [`history-traceability.md`](history-traceability.md) | archaeology only | the superseded v0.4.0–v0.11.0 requirement rows |
| 15 | [`archive/v2-acceptance-audit.md`](archive/v2-acceptance-audit.md) | archaeology only | the 2026-10-28 pre-implementation audit, kept unedited as history |

## Status vocabulary

Every status column in these documents uses exactly one of these values. Nothing else is a valid status.

| Status | Meaning |
|---|---|
| `implemented` | The behaviour exists in code and at least one automated test fails if it regresses. |
| `tested` | The behaviour is covered by an automated test that runs in `npm test`; use it only when the requirement is a test contract rather than a feature. |
| `manual` | The behaviour exists but only manual or browser checks exist; it is not covered by `npm test`. |
| `documented` | The requirement is satisfied by documentation alone, with no code path. |
| `proposed` | A decision or schema exists as a proposal and is not implemented. |
| `blocked` | Implementation is impossible or unsafe until an external input arrives (approval, licence, a real Figma file). |
| `not-implemented` | The scope is known and explicitly out of the current product. |
| `superseded` | Replaced by a later row or decision; kept only for history. |

`fixed` is not a status: a bug fix is `implemented` plus a test. `untested` is not a status either: it is `implemented` with a `manual` test column, or `blocked` when the test cannot be written yet.

## Rules for editing these documents

1. Numbers are copied from a command, never estimated. `npm test` prints the test, golden and ZIP counts; `node scripts/verify.mjs` prints the file count.
2. `node tests/docs-consistency.test.js` must pass. It fails when a documented count, file path or rule ID drifts from the code.
3. A fact lives in one document and is linked from the others. The acceptance checklist owns current status; the architecture report owns the decisions; the package contract owns the file list.
4. When a decision changes, update the decision report first, then the checklist, then the history document. Never leave two documents claiming different states.
5. Do not claim a behaviour is verified unless a command in this repository proves it. A mock or synthetic fixture is regression evidence, not acceptance evidence.
6. The Master Context is the first read for every new agent. Deep dives must stay consistent with it and with source code.

## Language policy

Documents aimed at a package consumer or at an external AI agent (`README.md`, `package-contract.md`, `verify-rules.md`, `glossary.md`, `engines/fig-engine/README.md`, `benchmark/ai/README.md`, `tests/fixtures/README.md`) are written in English, because the generated package and its diagnostics are English.

Persian is used for the full-context set and maintainer records: `project-context.md`, `logic-reference.md`, `engine-pipeline.md`, `ui-ux.md`, `operations-testing.md`, `v2-architecture-decisions.md`, `v2.0-acceptance-checklist.md`, `d7-font-asset-contract-proposal.md`, and `archive/`.

`traceability-matrix.md` stays English: it mirrors English code identifiers and test names.
