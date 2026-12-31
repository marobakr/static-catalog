# Agent guidelines

npm-workspaces monorepo for the VF product catalog. Read the `AGENTS.md` of the area you work in:

| Path                    | What                                                                          |
| ----------------------- | ----------------------------------------------------------------------------- |
| `packages/components/`  | `@vf/static-catalog-components` — source of truth (Figma → HTML/CSS/JS + Storybook) |
| `packages/liferay/`     | `@vf/liferay` — generated Liferay structures + FreeMarker templates (committed output) |
| `packages/liferay/theme/theme.css` | compiled Liferay theme global: Tailwind + `@vodafone/red-styles` + custom CSS |
| `packages/liferay/theme/theme.js` | compiled Liferay theme JS: all interactive component init functions |
| `tools/liferay-agent/`  | vf-static-framework + Liferay CLI and agents (git subtree, own lockfile, not a workspace) |
| `.github/`              | Copilot agents and skills: `figma-implement` (Figma → components), `vf-liferay` (components → Liferay) |
| `component-registry.json` | Generated list of components/variants with stable ids (`C01`, `C01-V1`) + Liferay ids |
| `.figma-design-output/` | Figma context/assets used by the figma agents (`cache/` is git-ignored)       |

Flow: Figma → `packages/components` → `npm run liferay:export` → `packages/liferay` → `tools/liferay-agent` → Liferay.

- Run commands from the repo root: `npm run dev`, `npm run build`, `npm run theme:css`, `npm run theme:js`, `npm run components:registry`, `npm run liferay:export`, `npm run agent:*`.
- Liferay global styles live in `packages/liferay/theme/theme.css`. Source: `packages/components/src/theme/liferay-theme.css`. Extra component CSS that utilities cannot cover goes in `packages/components/src/theme/custom.css`. Catalog leftover `vf-*` styles stay compiled into the same file for masks, crops, overlays, and JS hooks.
- Catalog and theme typography use only the `@vodafone/red-styles` font faces (`Vodafone VF EN` / `Vodafone VF AR`). `--vf-font-family` reads `--typography-font-family-primary`.
- Liferay global JS lives in `packages/liferay/theme/theme.js`. Source: `packages/components/src/theme/liferay-theme.js`.
- Liferay templates are FreeMarker markup only. CSS and JS belong in the theme globals, not in `source.html` or `template.ftl`.
- Never edit generated output to change design; fix it in `packages/components` (or the source HTML) and regenerate.
- Use the same kebab-case name for a component/feature everywhere (component folder, `packages/liferay/<name>`).
- Tool code changes in `tools/liferay-agent` should be pushed upstream with `git subtree push`.
- Secrets (Liferay passwords/cookies, npm tokens) live only in Windows Credential Manager or git-ignored files.