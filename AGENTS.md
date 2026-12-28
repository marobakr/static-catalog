# Agent guidelines

npm-workspaces monorepo for the VF product catalog. Read the `AGENTS.md` of the package you work in:

| Path                           | What                                                        |
| ------------------------------ | ----------------------------------------------------------- |
| `packages/components/`         | `@vf/static-catalog-components` — source of truth (Figma → HTML/CSS/JS + Storybook) |
| `packages/liferay-fragments/`  | `@vf/liferay-fragments` — Liferay FTL fragments derived from components |
| `tools/`                       | Internal tooling (e.g. `liferay-agent`), not published       |
| `.github/agents`, `.github/skills` | Copilot agents and skills                               |
| `.figma-design-output/`        | Figma context/assets used by the figma agent (`cache/` is git-ignored) |

Flow: Figma → `packages/components` → `packages/liferay-fragments` → Liferay.

- Run commands from the repo root: `npm run dev`, `npm run build`, or `npm run <script> -w <package>`.
- Never edit a derived package to change design; fix it in `packages/components` and regenerate.
- Use the same kebab-case name for a component everywhere (component folder, fragment folder,
  `fragmentEntryKey: vf-<name>`).
- Secrets (Liferay, npm registry) live only in git-ignored `.env` / `.npmrc`.
