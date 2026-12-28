# tools/

Internal tooling. Not npm workspaces — each tool keeps its own lockfile and `node_modules`.

- `liferay-agent/` — vf-static-framework (Gulp) + Liferay CLI scripts and the `figma-liferay` /
  `liferay-cms` agents (`liferay-agent/.github/agents`). Generated Liferay output is written to
  `packages/liferay/` (override with `LIFERAY_OUTPUT_DIR`).
  Imported with `git subtree` from
  `https://git.vf-eg.internal.vodafone.com/WEB/UI/vf-static-framework.git` (branch `master`).

From the repo root:

```bash
npm run agent:install      # npm ci inside tools/liferay-agent
npm run agent:start        # gulp serve
npm run agent:build        # production build
npm run liferay:discover   # check Liferay connectivity/auth
```

Sync with upstream:

```bash
git subtree pull --prefix=tools/liferay-agent https://git.vf-eg.internal.vodafone.com/WEB/UI/vf-static-framework.git master
git subtree push --prefix=tools/liferay-agent https://git.vf-eg.internal.vodafone.com/WEB/UI/vf-static-framework.git <branch>
```