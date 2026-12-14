# fig-engine module (contract 1)

HTML and component export for the plugin. The canonical runtime source is the Pixel-Perfect sibling
`figma-ai/html-generator` project; its SceneNode → IR → HTML/CSS pipeline is sandbox-safe. The old
`fig-engine` repository is retained only as provenance because the plugin never parses `.fig` files.
`npm run sync-engine:build` synchronizes this renderer and rebuilds the plugin.

## Layout

```
adapter.ts                 contract implementation (exportFrame, exportComponent)
ENGINE.json                provenance: source repo, version, commit, file hash, entry files
VENDOR-FILES.txt           exact vendored file list (pruned automatically on sync)
vendor/html-generator/     import closure of the renderer (converter, generators, registry, utils)
dist/fig-engine.bundle.js  esbuild IIFE bundle, global `FigEngine` (generated)
```

`code.js` is assembled as `FigEngine` bundle + `src/core.js` by `scripts/build.mjs`.

## Contract

```js
FigEngine.id                      // "fig-engine"
FigEngine.version                 // e.g. "1.0.0"
FigEngine.contract                // 1
FigEngine.capabilities            // ["frame", "component", "markers", "metadata"]

await FigEngine.exportFrame(node, tokens, options)
// -> { engine, version, name, width, height, bodyHtml, css, vars, links, fonts, rtl, nodes, assets, files, components, structure, notes }

await FigEngine.exportComponent(node, tokens, options, classNames?)
// -> { engine, version, nodeId, name, className, width, height, html, css, vars, nodes, files, metadata, notes }
```

- `tokens` is the core token map (`refTokenMap`), used for value matching and CSS variables.
- `exportComponent` accepts an optional `Set` of class names so components in one build share a namespace and
  do not collide; `COMPONENT_SET` nodes render their first variant.
- Shared Reference CSS is composed in `core.js`, not by a renderer option: the engine returns frame CSS, used
  variables and token map; the core adds the deterministic `../tokens.css` link. No engine API emits stylesheet links.
- `options.matchColorsByValue` maps raw colors to tokens by value; `options.embedImages` keeps assets inline.
- Output is pure CSS (no Tailwind), px units, no reset; the adapter adds links/fonts/asset externalization.
- `markers`: reference frames carry `data-component` / `data-component-id` on every node that came from a Figma
  component, so a frame states which component each subtree is — the link from `reference/*.html` to
  `components/*.html` that a standalone HTML file can actually hold.
- `metadata`: the engine's `readComponentMetadata` also yields the Component **Set** identity and the property
  values, so markers grow to `data-component-family`, `data-component-family-id`, `data-variant-<axis>` and
  `data-component-prop-<name>`. `exportFrame.components` is the de-duplicated list of components the frame uses
  (id, name, family, variantProperties, propertyDefinitions) plus the actual instance IDs and names observed for
  each one. `exportComponent.metadata` describes the exported component itself. `core.js` writes these into
  `components/index.json` (`metadata`, `usedIn` and the component graph).
- `exportFrame.structure` is the IR-backed tag/component tree with real Figma node IDs and variant values. It omits
  text, generated classes and styles so `core.js` can build deterministic observed-pattern fingerprints and exact evidence.
- `core.js` checks `contract === 1` before using the module. If the contract changes, bump it in both places.

### Renderer options the adapter deliberately leaves off

| Renderer option | Why the plugin does not use it |
|---|---|
| `componentDedup` | It shares one class per component and emits its rules once, across the whole export. Each reference frame here must stay standalone HTML, so a later frame would reference rules its own stylesheet does not contain. |
| `responsive` / `intrinsicReflow` / `designWidth` | The reference HTML is visual evidence: it has to render at the size it was designed at, not reflow. |
| `embedFontsBase64` / `customFonts` | The Figma Plugin API does not hand out font files. Instead, core writes the `@font-face` rules and a `fonts/` folder instruction inline into the reference HTML that needs them; no separate `fonts.css` file is shipped. |
| `debugFigmaIds` | `data-figma-id` is for the pixel-diff harness; the package keeps the markup clean. |

## Updating the engine

```
npm run sync-engine          # vendor changed files from the Pixel-Perfect html-generator checkout
npm run sync-engine:build    # sync, rebuild the bundle, reassemble code.js
node scripts/build.mjs       # bundle + assemble only
node scripts/sync-fig-engine.mjs --dry   # report added/changed/removed vendored files, write nothing
```

The primary path defaults to the sibling `figma-ai/html-generator` checkout. The legacy `fig-engine` checkout
contributes provenance only and is not required to render HTML. Set `FIG_ENGINE_HTML_GENERATOR` and
`FIG_ENGINE_DIR` (or pass `--html` / `--source`) to point elsewhere.

The sync script resolves the import closure from these entries, copies only runtime files, fails on new
unexpected external imports, prunes removed files, and records hash + commit in `ENGINE.json`. After syncing,
run `node tests/figma-mock.test.js` — it asserts the engine is present, exposes component export, and renders
reference frames through it.

## Build requirements

`esbuild` is required for bundling (`node_modules/esbuild`). `--assemble-only` reuses the existing dist bundle.
`--no-engine` assembles core alone; the plugin then cannot render references or component HTML.
