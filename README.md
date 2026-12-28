# VF Catalog

Monorepo (npm workspaces) for the VF product catalog: a static component library built from Figma,
the Liferay agent tooling, and the Liferay output generated from it.

```
packages/
  components/          @vf/static-catalog-components — HTML/CSS/JS components + Storybook (see its README)
  liferay/             @vf/liferay — generated Liferay structures + FreeMarker templates
tools/
  liferay-agent/       vf-static-framework + Liferay CLI/agents (git subtree, see tools/README.md)
scripts/               repo-wide scripts
.github/               Copilot agents & skills
.figma-design-output/  Figma context and assets used by the figma agents
docs/                  extra documentation
```

## Development

```bash
npm install                 # installs the workspaces (packages/*)
npm run dev                 # Storybook for components → http://localhost:6006
npm run build               # builds every workspace
npm run agent:install       # installs tools/liferay-agent (separate lockfile)
npm run liferay:discover    # check Liferay connectivity/auth
```

## Pushing components to Liferay

Use the **vf-liferay** Copilot agent: it asks for the component and variants, shows a preview, and
pushes after you confirm. The underlying commands:

```bash
npm run components:registry -- --list                       # ids of every component/variant
npm run liferay:export -- C15 --variants C15-V1 --set recommended=true --name pricing-card-recommended
# → packages/liferay/<feature>/source.html + preview at packages/liferay/.preview/<component>.html
```

Liferay settings live in `tools/liferay-agent/liferay/config.json`; passwords/cookies are stored in
Windows Credential Manager (`node tools/liferay/discover.js save-password|save-cookie`).
Copy `.npmrc.example` to `.npmrc` for the npm registry (git-ignored).