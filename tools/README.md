# tools/

Internal tooling (not published). Each subfolder with a `package.json` is an npm workspace.

- `liferay-agent/` — agent that converts components into Liferay FTL fragments
  (`packages/liferay-fragments`) and deploys them to Liferay.

Bring an external repo in with history (preferred over a nested clone / submodule):

```bash
git subtree add --prefix=tools/liferay-agent <repo-url> main
```
