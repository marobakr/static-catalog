# VF Catalog

Monorepo (npm workspaces) for the VF product catalog: a static component library built from Figma
and the Liferay fragments generated from it.

```
packages/
  components/          @vf/static-catalog-components — HTML/CSS/JS components + Storybook (see its README)
  liferay-fragments/   @vf/liferay-fragments — Liferay FTL fragment collections
tools/                 internal tooling (liferay-agent, …)
scripts/               repo-wide scripts
.github/               Copilot agents & skills, CI workflows
.figma-design-output/  Figma context and assets used by the figma agent
docs/                  extra documentation
```

## Development

```bash
npm install                 # installs all workspaces
npm run dev                 # Storybook for components → http://localhost:6006
npm run build               # builds every workspace
npm run build:components    # builds only @vf/static-catalog-components
npm run fragments:build     # builds Liferay fragment zips
npm run fragments:deploy    # pushes fragments to Liferay (uses .env)
```

Copy `.env.example` to `.env` for Liferay credentials, and `.npmrc.example` to `.npmrc` for the
npm registry. Both are git-ignored.
