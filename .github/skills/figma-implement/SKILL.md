# Figma Implement — Consolidated Skills

Master skill file for the `figma-implement` agent. Load this file first; it references the sub-skills below in order.

## Sub-skills (load in order when needed)

| Step | Skill file | When to load |
|------|-----------|--------------|
| 1 | `asset-pipeline.md` | Always — before any HTML generation |
| 2 | `flow-spec.md` | Multi-screen flows only |
| 3 | `sub-agents.md` | Multi-screen or 4+ section pages |
| 4 | `visual-qa.md` | After implementation, before sign-off |

## Angular conversion bridge

When the `figma-implement` agent outputs vanilla HTML/CSS/JS (no framework detected), the Build Agent must convert the output into Angular before continuing its normal flow:

1. Read all files from `.figma-design-output/<FlowName>/` (index.html, css/styles.css, js/app.js, assets/).
2. Convert HTML into Angular component templates using modern Angular syntax (`@if`, `@for`, `@switch`).
3. Convert CSS into component-scoped SCSS, mapping tokens to `src/scss/variables` where exact matches exist.
4. Convert JS logic into Angular services/component class code using Signals (`signal`, `computed`, `effect`), `inject()`, and `ChangeDetectionStrategy.OnPush`.
5. Place converted files into the target feature module path under `src/app/feature-modules/<feature-module-name>/`.
6. Delete the intermediate `.figma-design-output/<FlowName>/` vanilla output after successful conversion.

After conversion, the Build Agent resumes its normal post-static-UI flow (FEATURES-CONTEXT compliance, SCSS refinement, API wiring, i18n).
