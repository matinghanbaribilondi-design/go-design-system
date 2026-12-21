# Component reuse

1. Search the compact catalog in `agent/context.json` by family name or ID. Select the exported variant whose properties match the task; inspect its HTML and the corresponding family record in `components/index.json` only if more detail is needed.
2. Reuse its body markup and classes with the unmodified `components.css` and `tokens.css`. Preserve structure, SVG assets, sizing and variant-specific rules. Replace content and attach application behavior where appropriate.
3. Set `data-component-family-id` to the catalog family ID and `data-component-id` to the selected variant ID on the reused root. Keep each variant identity exact.
4. Check nested dependencies and required tokens. Report missing evidence instead of replacing existing components by hand. For a genuinely missing component, follow the current `ai-control.md` policy.
